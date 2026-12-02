# Calculadora de facturación y retenciones

## 1. Propósito y alcance

La calculadora estima el importe de una factura en México cuando una **persona física factura a una persona moral**. Permite responder dos preguntas:

1. **Conozco el subtotal:** ¿cuánto recibiré después de sumar el IVA y restar las retenciones?
2. **Conozco el neto que deseo recibir:** ¿qué subtotal necesito facturar para aproximarme a ese importe?

Hay dos calculadoras separadas, una por régimen. Cada una muestra subtotal, IVA trasladado, ISR retenido, IVA retenido y total para la operación elegida. Sus resultados son **orientativos**: dependen de la clasificación, tasa y régimen, y no sustituyen la revisión de una persona especialista.

Esta herramienta es distinta de la calculadora de ISR RESICO mensual y anual del sitio. Aquella estima ISR para un periodo de ingresos; esta estima los importes de **una operación de facturación**.

**Direcciones:** `/calculadoras/facturacion-resico` y `/calculadoras/facturacion-actividad-empresarial`. La dirección anterior `/calculadoras/facturacion-persona-moral` permite elegir entre ambas.

> **Importante:** este documento describe lo que hace el código, no certifica que cada tratamiento sea jurídicamente aplicable a un caso concreto ni que siga vigente para 2027. Las reglas fiscales y los enlaces deben revisarse antes de publicar o utilizar el resultado para emitir un CFDI.

## 2. Conceptos básicos

| Concepto                  | Qué representa en esta calculadora                                                                                   |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Subtotal o base**       | Importe de la operación antes de agregar IVA o descontar retenciones.                                                |
| **IVA trasladado**        | IVA que se suma al subtotal según la tasa seleccionada.                                                              |
| **ISR retenido**          | Importe de ISR que se resta del pago al emisor según el régimen y la operación elegidos.                             |
| **IVA retenido**          | Parte o totalidad del IVA, o un porcentaje de la base en el caso de fletes, que se resta según la regla configurada. |
| **Total o neto estimado** | Subtotal más IVA trasladado menos ISR e IVA retenidos. Es lo que el modelo estima que paga el cliente.               |

El sistema presenta el último importe como «Total del CFDI / pago neto». Es una etiqueta del modelo: no comprueba el contenido de un CFDI ni emite o timbra uno.

## 3. Cómo utilizarla

### Paso 1: Seleccionar la calculadora

Abre la calculadora de **RESICO** o la de **actividad empresarial y profesional**, según el régimen que corresponda a tu operación. Cada página usa sus propias reglas de ISR.

### Paso 2: Elegir qué se va a facturar

Se selecciona una operación del menú, por ejemplo, venta de productos, servicios profesionales, fletes o arrendamiento. La operación determina:

- El tratamiento de IVA que se **precarga**.
- La regla de IVA retenido.
- La tasa de ISR retenido del modelo.
- La referencia informativa que se muestra en el resultado.

La selección es necesaria para calcular. Si se introduce un importe sin elegir una operación, se muestra una indicación en el selector.

### Paso 3: Indicar qué monto se conoce

**Antes de impuestos:** se escribe el subtotal de la factura. El resultado principal será el neto estimado que pagará el cliente.

**Neto a recibir:** se escribe el importe que se desea recibir después de las retenciones. El resultado principal será el subtotal estimado necesario.

Si ya existe un resultado y se cambia de modo, el formulario coloca en el campo el total o el subtotal del cálculo anterior, según corresponda. Si no existe un resultado, conserva lo que se haya escrito.

Si el valor transferido supera el límite de captura indicado en el paso siguiente, el campo queda inválido hasta que se ajuste el importe. Si no hay un resultado válido, cambiar de modo conserva el importe escrito.

### Paso 4: Capturar el importe

El importe se expresa en pesos mexicanos (MXN), debe ser mayor que cero y no superar **$9,999,999,999.99**. Se aceptan hasta dos decimales, con o sin comas de miles correctamente agrupadas. Ejemplos:

- Válidos: `25000`, `25000.00`, `25,000.00` y `$25,000.00`.
- No válidos: `0`, `-100`, `12.345` y `25,00.00`.

Al salir del campo, un importe válido se muestra con separadores de miles y dos decimales. Si el importe no es válido, se muestra un error y no se calcula el resultado.

### Paso 5: Revisar el IVA

La herramienta ofrece estas opciones:

| Opción                      | Tratamiento numérico del modelo                                                                 |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| **16% · Tasa general**      | Suma 16% del subtotal como IVA.                                                                 |
| **8% · Estímulo aplicable** | Suma 8% del subtotal como IVA. La aplicación del estímulo depende de sus requisitos y vigencia. |
| **0% · Tasa cero**          | Calcula $0.00 de IVA trasladado.                                                                |
| **Exento de IVA**           | Calcula $0.00 de IVA trasladado. No es lo mismo, fiscalmente, que tasa cero.                    |

Al seleccionar una operación se precarga el valor indicado en la tabla de la sección 4. **El usuario puede cambiarlo por cualquiera de los cuatro valores**. Elegir otra operación vuelve a cargar su IVA predeterminado. La calculadora no verifica que la combinación elegida sea válida ni que se cumplan los requisitos del estímulo, la tasa cero o la exención.

En particular, no se debe asumir que cualquier servicio médico, cualquier renta de vivienda o cualquier venta califica automáticamente para una exención o tasa especial. Hay que revisar las condiciones del caso concreto.

### Paso 6: Leer el resultado

Con un importe válido y una operación seleccionada aparece automáticamente el desglose. En el modo de neto deseado, se muestra el subtotal necesario. No hace falta pulsar un botón de cálculo.

Se muestran:

1. Subtotal antes de impuestos.
2. IVA trasladado y tratamiento seleccionado.
3. ISR retenido y porcentaje configurado.
4. IVA retenido y porcentaje mostrado.
5. Total estimado.

Si se está calculando desde un neto y el redondeo impide alcanzar exactamente el importe objetivo, se muestra un aviso con el neto obtenido.

## 4. Operaciones y tasas configuradas

La tabla describe **la configuración actual**, no una conclusión fiscal universal. Las tasas de IVA indicadas son predeterminadas y pueden modificarse manualmente en la interfaz.

| Operación                                                                    | IVA precargado | Regla de IVA retenido                                | ISR RESICO |                     ISR actividad/profesional |
| ---------------------------------------------------------------------------- | -------------: | ---------------------------------------------------- | ---------: | --------------------------------------------: |
| Venta de productos o mercancías                                              |            16% | Ninguna                                              |      1.25% |                                            0% |
| Venta de productos o mercancías · IVA 0%                                     |             0% | Ninguna                                              |      1.25% |                                            0% |
| Servicios prestados como actividad empresarial                               |            16% | Ninguna                                              |      1.25% |                                            0% |
| Autotransporte terrestre de mercancías (fletes)                              |            16% | 4% del subtotal                                      |      1.25% |                                            0% |
| Venta de desperdicios para insumo industrial o comercialización              |            16% | Todo el IVA trasladado calculado                     |      1.25% |                                            0% |
| Honorarios por servicios profesionales independientes                        |            16% | Dos terceras partes del IVA calculadas desde la base |      1.25% |                                           10% |
| Honorarios médicos, veterinarios y dentales que requieren título profesional |         Exento | Dos terceras partes del IVA calculadas desde la base |      1.25% |                                           10% |
| Renta de casa habitación sin amueblar                                        |         Exento | Dos terceras partes del IVA calculadas desde la base |      1.25% |                                           10% |
| Renta de local, oficina o bodega                                             |            16% | Dos terceras partes del IVA calculadas desde la base |      1.25% |                                           10% |
| Renta de maquinaria, equipo u otros bienes muebles                           |            16% | Dos terceras partes del IVA calculadas desde la base |      1.25% |                                            0% |
| Comisiones                                                                   |            16% | Dos terceras partes del IVA calculadas desde la base |      1.25% | 0%, bajo el supuesto de actividad empresarial |

Para actividad empresarial y profesional, la renta de equipo se identifica en la interfaz como actividad empresarial. Las rentas de inmuebles se calculan bajo el supuesto de arrendamiento usado en el material entregado; esa clasificación debe confirmarse.

**Comisiones: discrepancia conocida.** El Excel entregado agrupa comisiones y renta de oficina con una retención de ISR del 10%. El HTML de actividad empresarial y profesional aplica 0% a la comisión mercantil bajo su supuesto de actividad empresarial. Se utiliza el valor del HTML aprobado; la clasificación y la tasa aplicables deben confirmarse para cada caso.

## 5. Fórmulas

La calculadora trabaja internamente con **centavos enteros** y redondea cada rubro a centavos. Para facilitar la lectura, a continuación se expresan las fórmulas en pesos:

```text
IVA trasladado = redondear a centavos(subtotal × tasa de IVA)

ISR retenido = redondear a centavos(subtotal × tasa de ISR configurada)

Neto estimado = subtotal + IVA trasladado − ISR retenido − IVA retenido
```

La tasa seleccionada para IVA exento se trata numéricamente como cero.

### Reglas de IVA retenido

Según la operación seleccionada se utiliza una de estas reglas:

1. **Ninguna:** IVA retenido = $0.00.
2. **Dos terceras partes:** IVA retenido = redondear a centavos(subtotal × tasa de IVA × 2/3). Se calcula a partir de la base sin redondear primero el IVA intermedio.
3. **Fletes:** con IVA de 16% u 8%, IVA retenido = redondear a centavos(subtotal × 4%). Con IVA 0% o exento, no se retiene IVA.
4. **Totalidad:** IVA retenido = IVA trasladado ya redondeado.

Con IVA de 16%, dos terceras partes equivalen aproximadamente a 10.6667% del subtotal; con IVA de 8%, a aproximadamente 5.3333%. La interfaz muestra hasta cuatro decimales en el porcentaje, pero el cálculo de dos tercios usa la fracción, no el porcentaje mostrado redondeado.

El tratamiento de fletes con IVA 0% o exento sigue el HTML recibido; debe verificarse su aplicación fiscal en cada operación.

### Cálculo desde el neto deseado

Primero se estima una base mediante:

```text
factor = 1 + tasa de IVA − tasa de ISR − tasa de IVA retenido
subtotal aproximado = neto deseado / factor
```

En esa estimación, la tasa de IVA retenido es cero, dos tercios de la tasa de IVA, 4% o la tasa de IVA completa, según la operación; con IVA 0% o exento es cero. Después se prueban subtotales desde cuatro centavos por debajo hasta cuatro centavos por encima de la estimación redondeada, sin bajar de un centavo, y se elige el que produce el neto más cercano tras redondear cada rubro. Si dos candidatos tienen la misma distancia, se prefiere el que produce el neto más alto. Es posible que distintos subtotales produzcan el mismo neto por redondeo.

## 6. Ejemplos de cálculo

Los siguientes ejemplos reproducen la lógica de la aplicación. Son ilustrativos, no instrucciones para timbrar una factura.

### Ejemplo A: venta RESICO con IVA de 16%

**Datos:** venta de productos, subtotal $10,000.00, ISR retenido 1.25%, sin IVA retenido.

| Concepto           |        Importe |
| ------------------ | -------------: |
| Subtotal           |     $10,000.00 |
| Más IVA 16%        |      $1,600.00 |
| Menos ISR 1.25%    |        $125.00 |
| Menos IVA retenido |          $0.00 |
| **Neto estimado**  | **$11,475.00** |

### Ejemplo B: servicios profesionales RESICO con IVA de 16%

**Datos:** subtotal $10,000.00; ISR retenido 1.25%; IVA retenido equivalente a dos tercios del IVA.

| Concepto                                |        Importe |
| --------------------------------------- | -------------: |
| Subtotal                                |     $10,000.00 |
| Más IVA 16%                             |      $1,600.00 |
| Menos ISR 1.25%                         |        $125.00 |
| Menos IVA retenido: $10,000 × 16% × 2/3 |      $1,066.67 |
| **Neto estimado**                       | **$10,408.33** |

Si se captura **$10,408.33** como neto deseado con las mismas opciones, el cálculo inverso devuelve un subtotal de **$10,000.00**.

### Ejemplo C: servicio médico RESICO con IVA exento

**Datos:** supuesto de servicio médico exento, subtotal $10,000.00.

| Concepto          |       Importe |
| ----------------- | ------------: |
| Subtotal          |    $10,000.00 |
| IVA trasladado    |         $0.00 |
| Menos ISR 1.25%   |       $125.00 |
| IVA retenido      |         $0.00 |
| **Neto estimado** | **$9,875.00** |

La exención debe ser aplicable al servicio y a quien lo presta; la opción precargada no verifica esos requisitos.

### Ejemplo D: servicios profesionales en actividad empresarial y profesional

**Datos:** subtotal $50,000.00, IVA 16%, ISR retenido 10% e IVA retenido de dos tercios.

| Concepto                                |        Importe |
| --------------------------------------- | -------------: |
| Subtotal                                |     $50,000.00 |
| Más IVA 16%                             |      $8,000.00 |
| Menos ISR 10%                           |      $5,000.00 |
| Menos IVA retenido: $50,000 × 16% × 2/3 |      $5,333.33 |
| **Neto estimado**                       | **$47,666.67** |

El Excel de referencia usa el porcentaje aproximado **10.6667%** sobre la base, por lo que en su ejemplo de $50,000 obtiene $5,333.35 de IVA retenido y $47,666.65 netos. La diferencia de **$0.02** se debe al método de aproximación y redondeo, no a que la aplicación utilice una tasa distinta de dos tercios.

### Ejemplo E: flete RESICO con IVA de 16%

**Datos:** subtotal $10,000.00, IVA 16%, ISR 1.25% y retención de IVA del 4% de la base.

| Concepto                             |        Importe |
| ------------------------------------ | -------------: |
| Subtotal                             |     $10,000.00 |
| Más IVA 16%                          |      $1,600.00 |
| Menos ISR 1.25%                      |        $125.00 |
| Menos retención de IVA 4% de $10,000 |        $400.00 |
| **Neto estimado**                    | **$11,075.00** |

## 7. Relación con los archivos entregados

Se utilizaron dos prototipos HTML de la propietaria: uno para RESICO y otro para actividad empresarial y profesional. Ambos calculan subtotal y neto de facturas, con distintas retenciones. El proyecto presenta una página para cada uno y comparte las funciones de cálculo.

El archivo **«CALCULADORA PARA FACTURAR 2027.xlsx»** contiene una hoja con ejemplos de facturación de personas físicas a personas morales:

- La parte superior parte de un **importe bruto/subtotal** y calcula el neto.
- La parte inferior parte de un **importe neto** y estima el bruto necesario.
- Presenta columnas de ejemplo para RESICO y para actividad empresarial y profesional, con operaciones como servicios, comisiones y arrendamiento.
- Utiliza $10,000 o $50,000 como importes de ejemplo, según la columna.

El Excel sirvió como referencia para los ejemplos y algunos supuestos; **no está integrado en la aplicación ni se consulta cuando alguien usa la calculadora**.

El nombre del archivo menciona 2027, pero eso **no demuestra por sí solo** que sus tasas y supuestos estén confirmados para ese año.

## 8. Limitaciones y revisión necesaria

- Solo modela una operación y un tratamiento de IVA por cálculo, con pago íntegro a una persona moral.
- No comprueba el régimen real, la situación fiscal, el tipo de cliente, la elegibilidad para RESICO, el estímulo fronterizo, la exención o la tasa cero.
- No considera facturas con varios conceptos, tasas mixtas, pagos parciales, descuentos, complementos, deducciones ni tratamientos especiales.
- No calcula la declaración mensual o anual ni determina el ISR definitivo, IVA acreditable o saldo a favor.
- El total puede diferir del cálculo de un sistema de facturación por tratamiento de conceptos, precisión y redondeo.
- Los enlaces legales de la interfaz pueden estar caídos o no abrir correctamente; no se han certificado como disponibles.
- La clasificación de comisiones y el tratamiento de fletes con IVA 0% o exento requieren revisión específica, como se explica arriba.
- Antes de usar o publicar el cálculo, una persona especialista debe validar **las reglas aplicables a la operación y la normativa vigente para la fecha de facturación**.

## 9. Referencia técnica para mantenimiento

| Archivo                                                                          | Responsabilidad                                                                                          |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [`app/components/InvoiceCalculator.vue`](./app/components/InvoiceCalculator.vue) | Interfaz, valores seleccionados, validación visible y presentación del resultado.                        |
| [`app/utils/invoice-calculator.ts`](./app/utils/invoice-calculator.ts)           | Catálogo de actividades, tasas precargadas, lectura del importe y fórmulas de cálculo directo e inverso. |
| [`app/utils/calculators.ts`](./app/utils/calculators.ts)                         | Registro de la calculadora disponible y su descripción.                                                  |
| [`app/pages/calculadoras/[slug].vue`](./app/pages/calculadoras/%5Bslug%5D.vue)   | Página que resuelve el slug y muestra el componente de la calculadora.                                   |

Las reglas de operaciones están en `invoiceActivities`. Los cálculos están en `calculateInvoice` y `calculateInvoiceFromNet`. Para modificar tasas o supuestos, es necesario revisar tanto el catálogo como las explicaciones, ejemplos y referencias de la interfaz; después se deben probar los cálculos directos e inversos, los bordes de redondeo y las combinaciones de IVA.
