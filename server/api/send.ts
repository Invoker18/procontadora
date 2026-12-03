import { Resend } from 'resend'

function requiredText(
  body: Record<string, unknown>,
  field: string,
  maxLength: number,
  multiline = false
): string {
  const value = body[field]
  if (typeof value !== 'string') {
    throw createError({ statusCode: 400, statusMessage: `Invalid ${field}` })
  }

  const trimmed = value.trim()
  const invalidControlCharacters = multiline
    ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/
    : /[\u0000-\u001f\u007f]/
  if (!trimmed || trimmed.length > maxLength || invalidControlCharacters.test(trimmed)) {
    throw createError({ statusCode: 400, statusMessage: `Invalid ${field}` })
  }

  return trimmed
}

function optionalText(body: Record<string, unknown>, field: string, maxLength: number): string {
  const value = body[field]
  if (value === undefined) return ''
  if (typeof value !== 'string') {
    throw createError({ statusCode: 400, statusMessage: `Invalid ${field}` })
  }

  const trimmed = value.trim()
  if (trimmed.length > maxLength || /[\u0000-\u001f\u007f]/.test(trimmed)) {
    throw createError({ statusCode: 400, statusMessage: `Invalid ${field}` })
  }

  return trimmed
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }

    return entities[character] ?? character
  })

export default defineEventHandler(async (event) => {
  assertMethod(event, 'POST')

  const body: unknown = await readBody(event)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid request body' })
  }
  const fields = body as Record<string, unknown>

  const name = requiredText(fields, 'name', 120)
  const business = optionalText(fields, 'business', 160)
  const phone = optionalText(fields, 'phone', 40)
  const email = requiredText(fields, 'email', 254)
  const sector = requiredText(fields, 'sector', 120)
  const message = requiredText(fields, 'message', 3000, true)

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid email address' })
  }
  if (fields.acceptedPrivacy !== true) {
    throw createError({ statusCode: 400, statusMessage: 'Privacy consent is required' })
  }

  const config = useRuntimeConfig(event)
  const resendApiKey = config.resendApiKey || process.env.RESEND_API_KEY
  if (!resendApiKey) {
    throw createError({ statusCode: 503, statusMessage: 'Resend API key is not configured' })
  }
  if (!config.resendFromEmail || !config.contactEmail) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Email sender or recipient is not configured'
    })
  }

  const response = await new Resend(resendApiKey).emails.send({
    from: config.resendFromEmail,
    to: [config.contactEmail],
    replyTo: email,
    subject: `Nuevo mensaje de contacto: ${name}`,
    html: `
      <div style="margin:0;background:#faf7f2;padding:32px 16px;font-family:Arial,sans-serif;color:#2a1112">
        <div style="max-width:640px;margin:0 auto;overflow:hidden;border:1px solid #e9dac3;border-radius:12px;background:#ffffff">
          <div style="background:#fef9f2;padding:24px 28px;border-bottom:1px solid #e9dac3">
            <img src="https://www.procontadora.com/images/logo.png" alt="PRO Contadora" width="220" height="57" style="display:block;width:220px;max-width:100%;height:auto;color:#410005;font-weight:bold">
            <h1 style="margin:20px 0 0;color:#410005;font-family:Georgia,serif;font-size:24px">Nuevo mensaje de contacto</h1>
          </div>
          <div style="padding:24px 28px">
            <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5">
              <tr><td style="width:190px;padding:10px 12px;background:#faf7f2;color:#564241;font-weight:bold">Nombre completo</td><td style="padding:10px 12px;background:#faf7f2">${escapeHtml(name)}</td></tr>
              <tr><td style="padding:10px 12px;color:#564241;font-weight:bold">Clínica, consultorio o negocio</td><td style="padding:10px 12px">${escapeHtml(business || 'No proporcionado')}</td></tr>
              <tr><td style="padding:10px 12px;background:#faf7f2;color:#564241;font-weight:bold">WhatsApp o teléfono</td><td style="padding:10px 12px;background:#faf7f2">${escapeHtml(phone || 'No proporcionado')}</td></tr>
              <tr><td style="padding:10px 12px;color:#564241;font-weight:bold">Correo electrónico</td><td style="padding:10px 12px">${escapeHtml(email)}</td></tr>
              <tr><td style="padding:10px 12px;background:#faf7f2;color:#564241;font-weight:bold">Sector o actividad</td><td style="padding:10px 12px;background:#faf7f2">${escapeHtml(sector)}</td></tr>
            </table>
            <div style="margin-top:24px;border-left:3px solid #c9a44d;border-radius:4px;background:#faf7f2;padding:18px 20px">
              <h2 style="margin:0 0 10px;color:#410005;font-family:Georgia,serif;font-size:18px">Tu mensaje</h2>
              <p style="margin:0;color:#564241;font-size:14px;line-height:1.7">${escapeHtml(message).replace(/\r?\n/g, '<br>')}</p>
            </div>
          </div>
        </div>
      </div>
    `,
    text: [
      'PRO CONTADORA',
      'NUEVO MENSAJE DE CONTACTO',
      '────────────────────────────────────────',
      '',
      'DATOS DE CONTACTO',
      `Nombre completo:       ${name}`,
      `Clínica/consultorio:   ${business || 'No proporcionado'}`,
      `WhatsApp o teléfono:   ${phone || 'No proporcionado'}`,
      `Correo electrónico:    ${email}`,
      `Sector o actividad:    ${sector}`,
      '',
      'MENSAJE',
      '────────────────────────────────────────',
      message
    ].join('\n')
  })

  if (response.error) {
    throw createError({ statusCode: 502, statusMessage: 'Unable to send email' })
  }

  return { success: true }
})
