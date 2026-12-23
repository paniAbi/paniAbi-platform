# [#28] Tamaños y presentaciones de un producto

Tarjeta de Trello: https://trello.com/c/tMgUyyMQ

## 1. Qué cambia para Abril

- **Hoy:** Abril puede cargar productos, pero no registrar dentro de cada uno sus tamaños o presentaciones.
- **Después de esta tarjeta:** podrá agregar y administrar tamaños o presentaciones propios de cada producto, sin cargar productos duplicados.
- **Por qué le importa a la panadería:** podrá organizar, por ejemplo, una torta en tamaños “Chica”, “Mediana” y “Grande”, y unas mini tortitas en “Media docena” y “Docena”.

## 2. Comportamiento esperado

| Situación | Qué ve o puede hacer Abril |
| --------- | -------------------------- |
| Consulta cualquier producto en la administración | Encuentra una opción clara “Tamaños y presentaciones”. Puede elegir en cuáles productos usarla; un producto puede existir y seguir disponible sin presentaciones. |
| Abre “Tamaños y presentaciones” | Ve las presentaciones una debajo de otra, con su nombre, estado “Disponible” o “No disponible” y una opción para editar cada una. Si no hay ninguna, ve cómo agregar la primera. |
| Agrega una presentación | Le pone un nombre propio, como “Chica”, “Familiar” o “Media docena”. Puede agregar otras más adelante sin modificar las anteriores. |
| Completa los datos | Porciones y cantidad de unidades son opcionales para cada presentación. Abril decide cuáles completar o modificar; son datos distintos y uno no se calcula a partir del otro. |
| Completa porciones o unidades | Las porciones admiten decimales y las unidades solo números enteros; cuando se completa una cantidad, debe ser mayor que cero. |
| Edita una presentación | Ve juntos nombre, porciones, unidades y disponibilidad. Puede cambiar uno o varios datos y aplicar todos con un único “Guardar cambios”. Las demás presentaciones y productos no cambian. |
| Intenta salir con cambios sin guardar | Ve un aviso y puede seguir editando o descartar todos los cambios. |
| Intenta repetir un nombre en el mismo producto | Ve un aviso: “Media docena” y “media-docena” cuentan como iguales, ignorando mayúsculas, tildes, signos y espacios de más. Puede corregir la escritura del nombre de la misma presentación. |
| Dos productos tienen una presentación “Chica” | Se permite, porque las presentaciones pertenecen a productos diferentes. |
| Escribe un nombre vacío, solo espacios o solo signos | Ve un aviso claro y conserva lo escrito. Se permiten nombres numéricos y nombres con símbolos acompañados de letras o números. |
| Escribe un nombre de más de 50 caracteres | Ve un aviso y no se guarda; conserva lo escrito para acortarlo. Un nombre de hasta 50 caracteres se puede guardar. |
| Desactiva una presentación | Sigue visible, identificada, editable y reactivable para Abril; conserva sus datos. |

### Disponibilidad del producto y sus presentaciones

1. Si una torta tiene “Chica” y “Grande” disponibles y Abril desactiva “Chica”, “Grande” y el producto permanecen disponibles.
2. Si intenta desactivar la última presentación disponible, ve un aviso de que el producto se verá como no disponible en la página pública mientras no tenga presentaciones disponibles. Puede cancelar sin cambiar nada o confirmar; el estado propio del producto permanece igual.
3. Si todas las presentaciones están no disponibles y Abril reactiva una, el producto vuelve a verse disponible en la página pública siempre que su propio estado esté disponible.
4. Si Abril marcó el producto completo como no disponible, reactivar una presentación no lo vuelve a mostrar disponible. El estado del producto se cambia desde su propia edición.
5. Un producto sin presentaciones sigue funcionando como hoy. Las presentaciones no se muestran al cliente en esta tarjeta.

## 3. Qué cambia respecto de hoy

Se agrega la administración de presentaciones propias de cada producto. La elección del cliente y las opciones como rellenos o toppings corresponden a tarjetas posteriores.

## 4. Qué vamos a probar

- [ ] Acceder a “Tamaños y presentaciones” desde cualquier producto y permitir que uno sin presentaciones siga disponible.
- [ ] Agregar “Chica”, “Mediana” y “Grande” a una torta y “Media docena” y “Docena” a otro producto, sin duplicar productos ni alterar otras presentaciones.
- [ ] Dejar porciones y unidades sin completar, completar solo una o ambas, y conservarlas al volver a abrir el producto.
- [ ] Aceptar porciones decimales, aceptar solo unidades enteras y rechazar cero, cantidades negativas o datos inválidos con un aviso claro y sin perder lo escrito.
- [ ] Editar nombre, porciones, unidades y disponibilidad juntos con un único guardado, sin alterar otras presentaciones, el resto del producto ni otros productos.
- [ ] Avisar antes de salir con cambios sin guardar y permitir continuar o descartar todos los cambios.
- [ ] Rechazar nombres vacíos, solo espacios o solo signos; aceptar nombres numéricos y con símbolos acompañados de letras o números.
- [ ] Guardar un nombre de 50 caracteres y mostrar un aviso para uno de 51, sin perder lo escrito.
- [ ] Detectar nombres repetidos dentro de un producto ignorando mayúsculas, tildes, signos y espacios de más; permitir corregir el nombre de la propia presentación y repetir el nombre en productos distintos.
- [ ] Desactivar y reactivar una presentación conservando su nombre y datos, y distinguir su estado en la administración.
- [ ] Desactivar una presentación cuando queda otra disponible y comprobar que el producto sigue disponible.
- [ ] Cancelar la desactivación de la última presentación disponible sin cambiar nada; confirmarla y comprobar que el producto se ve no disponible públicamente, aunque su propio estado siga disponible.
- [ ] Reactivar una presentación y comprobar que el producto vuelve a verse disponible si su propio estado está disponible; si Abril marcó el producto como no disponible, comprobar que sigue viéndose no disponible.
- [ ] Comprobar que un producto sin presentaciones sigue funcionando como hoy y que las presentaciones no se muestran al cliente.
- [ ] Comprobar que los avisos, estados y botones se entiendan en computadora y celular.

## 5. Cómo lo comprueba Abril

1. Entra a la administración de su página local con la cuenta de prueba y abre un producto inventado “TEST - Torta”.
2. Abre “Tamaños y presentaciones” y agrega “Chica” y “Grande”, completando porciones o unidades cuando corresponda. Verifica que aparecen con sus estados.
3. Edita una presentación, cambia varios datos y guarda una sola vez. Vuelve a abrirla y comprueba que se conservaron sin modificar la otra.
4. Prueba un nombre repetido, datos inválidos y la salida sin guardar; comprueba los avisos y que puede seguir editando.
5. Prueba desactivar una presentación, cancelar y confirmar la desactivación de la última, y reactivar una. Comprueba los avisos, el estado propio del producto y cómo se ve en la página pública; repite la reactivación con el producto marcado como no disponible.
6. Abre un producto inventado sin presentaciones y comprueba que puede permanecer disponible.

## 6. Pasos

1. Guardar las presentaciones propias de cada producto.
2. Permitir agregarlas y consultarlas desde la administración.
3. Permitir editar sus datos con un solo guardado y mostrar avisos claros.
4. Permitir desactivarlas y reactivarlas conservando su información.
5. Avisar antes de desactivar la última presentación disponible y reflejar la disponibilidad correspondiente en la página pública.

## 7. Información nueva para guardar

Cada producto puede tener ninguna o varias presentaciones propias. Cada presentación tiene un nombre y un estado de disponibilidad y puede tener porciones y cantidad de unidades; estos datos son independientes. La disponibilidad propia del producto se conserva al cambiar la de sus presentaciones.

## 8. Fuera de esta tarjeta

- Crear listas generales de rellenos, toppings u otras opciones: tarjeta 27; asociarlas a productos y tamaños corresponde a otra tarjeta.
- Configurar packaging, cantidades de opciones, obligatoriedad o incompatibilidades.
- Crear la pantalla de selección del cliente o su pedido; calcular costos, recetas o precios por presentación.
- Mostrar las presentaciones al cliente: corresponde a la tarjeta 26 o a la de selección del cliente.
- Borrar presentaciones definitivamente o implementar historial de pedidos.
- Unificar la edición de datos generales de productos: propuesta en la tarjeta 34.

## 9. Riesgos para el negocio

- Una presentación o un producto podrían quedar disponibles o no disponibles por error. Las consecuencias y confirmaciones deben quedar claras antes de aplicar el cambio.
- Reactivar una presentación no debe dejar sin efecto una decisión expresa de Abril de desactivar el producto completo.
- El precio sigue siendo uno solo para el producto completo, aunque tenga presentaciones como “Chica” y “Grande”. El precio por presentación llegará en una tarjeta posterior; Abril debe saberlo para no confundirse al cargarlo.
- La tarjeta 25 también agrega información a productos; no deben construirse al mismo tiempo sin coordinación de Mauricio. La tarjeta 17 ya está incorporada y aporta la disponibilidad del producto.
- La tarjeta 21 también cambia la pantalla de edición de productos. Si esta tarjeta empieza a construirse mientras la 21 está en curso, avisaremos a Mauricio para que decida el orden.
- Cuando exista historial de pedidos, los cambios posteriores deberán preservar la información de pedidos ya confirmados; esta tarjeta no construye ese historial.

## 10. Preguntas abiertas para Abril

Ninguna por ahora.

## 11. Cambios después de la aprobación

- **16/12/2026:** Se agregó junto a cada producto un indicador con la cantidad de presentaciones, o “Sin presentaciones”, para que Abril pueda identificarlos sin abrir cada uno.
