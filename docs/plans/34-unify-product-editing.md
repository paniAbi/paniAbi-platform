# [#34] Unificar la edición de un producto y sus cambios

Tarjeta de Trello: https://trello.com/c/UcSpZ7xJ

## 1. Qué cambia para Abril

- **Hoy:** algunas opciones para editar un producto están separadas y tienen distintos controles de guardado.
- **Después de esta tarjeta:** al abrir la edición verá juntos nombre, precio, categoría y disponibilidad, y podrá guardarlos con un solo botón. Cada presentación conserva su propio guardado.
- **Por qué le importa a la panadería:** será más fácil saber qué está editando y si se guardaron todos los cambios.

## 2. Comportamiento esperado

| Situación | Qué ve o puede hacer Abril |
| --------- | -------------------------- |
| Consulta la lista de productos | Cada producto se distingue visualmente y muestra su nombre en negrita y un poco más grande, junto con su precio y estado “Disponible” o “No disponible”. |
| Consulta productos de una categoría | Primero ve los disponibles y después los no disponibles, cada grupo en orden alfabético: “Alfajor” y “Budín” disponibles antes que “Arrollado” no disponible. |
| El producto está marcado disponible, pero todas sus presentaciones están no disponibles | Se muestra entre los no disponibles, con una aclaración de que es por sus presentaciones. La disponibilidad elegida para el producto no cambia; se conserva la regla de la tarjeta 28. |
| Reactiva una presentación de un producto disponible | Si ahora tiene al menos una presentación disponible, el producto vuelve a aparecer entre los disponibles y desaparece la aclaración. |
| Marca el producto como no disponible | Aparece entre los no disponibles por su estado propio y no muestra la aclaración de que se debe a las presentaciones. |
| Abre “Editar producto” | Ve un título como “Editar: Budín de limón” y los valores actuales de nombre, precio, categoría y disponibilidad, todos juntos. |
| El producto tiene tamaños o presentaciones | Encuentra la sección “Tamaños y presentaciones”, que funciona como establece la tarjeta 28. Cada presentación tiene su propio guardado. |
| Pasa entre la edición del producto y una presentación con cambios sin guardar | Ve un aviso y puede seguir editando o descartar los cambios pendientes antes de pasar a la otra parte. |
| Edita uno o varios datos | Puede cambiar los que necesite y usar un único botón “Guardar cambios”; al guardar se aplican todos juntos. “Cancelar” se distingue claramente. |
| Cambia el precio | Antes de guardar ve, sin tener que bajar la pantalla y tanto en computadora como en celular, el precio anterior y el nuevo, con “Confirmar y guardar” y “Seguir editando”. Hasta confirmar no se presenta como guardado. Si confirma, se guardan todos los cambios del producto; si cancela, no se guarda ninguno y puede seguir editando. Si no cambió el precio, no se pide confirmarlo. |
| Cambia la categoría | Elige una categoría existente o “Sin categoría” en un desplegable. Al guardar ve un mensaje con el destino y una opción para ir allí. |
| Elige una categoría desactivada | La categoría se identifica como desactivada. Antes de guardar se avisa que el producto no se verá en la página pública mientras permanezca allí y que su disponibilidad individual no cambia. También puede conservar una categoría desactivada que ya tenía. |
| Cambia la disponibilidad | Puede elegir “Disponible” o “No disponible” y guardarlo junto con los demás datos. |
| Intenta salir con cambios sin guardar | Ve un aviso y puede seguir editando o descartar todos los cambios. |
| Escribe un nombre vacío o repetido, un precio inválido o falla el guardado | Ve un aviso claro junto al dato cuando corresponda y conserva lo escrito para corregirlo o volver a intentarlo. |
| Se guardan los cambios del producto | Ve una confirmación clara de que se guardaron los cambios del producto. |
| Abre la edición en computadora o celular | Encuentra los controles y avisos de forma clara y puede completar la edición. |

## 3. Qué cambia respecto de hoy

Se reúnen las opciones existentes de edición, categoría y disponibilidad en una sola sección con un guardado común para los cuatro datos del producto. El guardado de cada presentación sigue como lo define la tarjeta 28; se mantienen las reglas existentes de nombres y precios.

**Avisos coincidentes:** si Abril cambia el precio y además elige una categoría desactivada, mostrar una sola confirmación con ambas cosas. Por ejemplo: “Precio: de $10.000 a $12.000. Categoría: Tortas de temporada — desactivada. El producto no se verá en la página pública mientras esté en esta categoría; su disponibilidad individual no cambiará”. Puede volver a editar sin guardar o confirmar y guardar los cambios del producto.

### Impacto en la interfaz

Hoy es difícil distinguir cada producto de sus acciones y saber si un cambio de precio ya quedó guardado. La lista destacará el nombre, el precio y el estado de cada producto y separará los productos visualmente. Al editar, el título identificará el producto y los cuatro datos compartirán un guardado; las presentaciones conservarán su guardado y se avisará si hay cambios pendientes al pasar de una parte a otra. La confirmación de precio será visible en computadora y celular. Comprobaremos que se identifique el producto correcto, que las acciones y los avisos se entiendan y que los nombres largos y los controles sigan siendo legibles.

## 4. Qué vamos a probar

- [ ] Ver los productos visualmente separados, con nombres destacados, precio y estados “Disponible” y “No disponible” expresados claramente.
- [ ] Ordenar primero los productos disponibles y después los no disponibles, cada grupo alfabéticamente en cada categoría.
- [ ] Si todas las presentaciones de un producto marcado disponible están no disponibles, mostrarlo entre los no disponibles y explicar el motivo sin cambiar su estado propio; al reactivar una presentación, comprobar que vuelve al grupo de disponibles y desaparece la aclaración; al marcar el producto como no disponible, comprobar que permanece en el grupo de no disponibles sin la aclaración de las presentaciones.
- [ ] Mostrar la confirmación del precio en un lugar visible en computadora y celular, con ambos precios y las opciones para confirmar y guardar o seguir editando, sin dar a entender que ya se guardó.
- [ ] Encontrar “Tamaños y presentaciones” al editar un producto; comprobar que sus datos y estados se conservan y que también se puede usar un producto sin presentaciones.
- [ ] Comprobar que la edición de una presentación conserva sus avisos y su disponibilidad según la tarjeta 28, incluidos el aviso al desactivar la última presentación disponible y la visibilidad pública del producto.
- [ ] Cambiar un dato y varios juntos, guardar una vez y comprobar que todos se conservan sin afectar otros productos.
- [ ] Comprobar que la confirmación indique que se guardaron los cambios del producto y que, al descartarlos, no se apliquen.
- [ ] Cambiar la disponibilidad, guardar y ver el nuevo estado en la lista de productos.
- [ ] Guardar sin cambiar el precio y comprobar que no se pide confirmar el precio.
- [ ] Pasar del producto a una presentación y de una presentación al producto con cambios sin guardar; comprobar el aviso y las opciones de seguir editando o descartar.
- [ ] Cambiar el precio y elegir una categoría desactivada y comprobar que se explican ambas consecuencias antes de confirmar.
- [ ] Comprobar que siguen funcionando la creación de un producto nuevo y la visualización pública de los productos.
- [ ] Cambiar un precio y comprobar el anterior y el nuevo, incluidos precios con y sin centavos.
- [ ] Cancelar la confirmación del precio y comprobar que no se guarda ningún cambio y que Abril puede seguir editando; confirmar y comprobar que se guardan todos.
- [ ] Mover un producto a otra categoría y a “Sin categoría”, comprobar el mensaje de destino y usar la opción para ir allí.
- [ ] Elegir y conservar una categoría desactivada, ver el aviso antes de guardar y comprobar que la disponibilidad individual no cambia y que el producto no se ve en la página pública mientras permanece allí.
- [ ] Salir sin guardar y elegir seguir editando o descartar; comprobar que los cambios descartados no se aplican.
- [ ] Mostrar avisos por nombres vacíos o repetidos, precios inválidos y fallos al guardar, sin perder lo escrito ni guardar parcialmente.
- [ ] Comprobar que los controles y mensajes se muestran en computadora y celular.

## 5. Cómo lo comprueba Abril

1. En la página local, entra a la administración con la cuenta de prueba y abre un producto inventado “TEST - Budín de limón”.
   Comprueba que los productos se distinguen y muestran nombre, precio y estado. En una categoría con productos de ambos estados, verifica que los disponibles aparezcan primero y que cada grupo esté en orden alfabético.
2. Comprueba que ve juntos nombre, precio, categoría y disponibilidad. Cambia varios datos y guarda una vez; vuelve a abrir el producto y verifica los cambios.
3. Cambia el precio y otro dato. En computadora y celular, comprueba que la confirmación se ve sin tener que bajar, con los valores anterior y nuevo; cancela y verifica que puede seguir editando. Luego confirma y comprueba que se guardaron juntos.
4. Mueve el producto a una categoría inventada, revisa el mensaje y va al destino. Repite la prueba con “Sin categoría” y con una categoría desactivada, comprobando el aviso y la página pública.
5. Intenta salir con cambios sin guardar, primero sigue editando y después descarta. Prueba un nombre repetido y un precio inválido, revisando los avisos y lo que quedó escrito.
6. Busca “Tamaños y presentaciones”, cambia un dato del producto sin guardar e intenta entrar a una presentación; comprueba el aviso. Repite la prueba al pasar de una presentación con cambios sin guardar al producto.
7. Repite las acciones en computadora y celular. Proponer a Abril que realice tareas en ambas pantallas sin indicarle dónde tocar y observar dónde duda.

## 6. Pasos

1. Mostrar juntos el nombre, el precio, la categoría y la disponibilidad del producto y guardar sus cambios en conjunto.
2. Mostrar los avisos y confirmaciones al cambiar el precio, salir sin guardar o corregir datos inválidos.
3. Aclarar el destino al mover un producto y permitir ir a la categoría elegida.
4. Mostrar claramente los estados de disponibilidad y los avisos para categorías desactivadas.
5. Mantener accesible “Tamaños y presentaciones” como en la tarjeta 28 y avisar sobre cambios sin guardar al pasar entre una parte y la otra.

6. Separar visualmente los productos de la lista y ordenarlos por disponibilidad, con una aclaración cuando ninguna presentación está disponible.

## 7. Información nueva para guardar

No. Se utilizan los datos existentes del producto, el estado de categoría previsto en la tarjeta 21 y los tamaños y presentaciones de la tarjeta 28.

## 8. Fuera de esta tarjeta

- Agregar fotos, descripciones u otras características nuevas al producto.
- Crear o editar categorías y definir su visibilidad pública: tarjeta 21.
- Crear tamaños y presentaciones: tarjeta 28.

## 9. Riesgos para el negocio

- Con guardados separados, Abril podría creer que guardó todo. El aviso al pasar de una parte a la otra debe aclarar que hay cambios pendientes.
- Al elegir una categoría desactivada, el producto deja de verse públicamente aunque su estado individual no cambie; el aviso debe explicar ambas cosas.
- Esta tarjeta se construye después de la 21 y de la 28, teniendo en cuenta la sección de tamaños y presentaciones.
- Los cambios de la edición no deben hacer que las presentaciones pierdan datos, avisos o reglas de disponibilidad.

## 10. Preguntas abiertas para Abril

Ninguna.

## 11. Cambios después de la aprobación

- **19/12/2026:** Se agregan la separación visual y el destaque de los productos, el orden por disponibilidad, la aclaración cuando no hay presentaciones disponibles y la ubicación visible de la confirmación del precio, a partir de las pruebas de Flor y la revisión de Mauricio.

- **22/12/2026:** Se confirma la aclaración para productos sin presentaciones disponibles, se detallan los cambios al reactivar una presentación o marcar el producto como no disponible y se agrega un paso para la lista, según la revisión de Mauricio. Se incorpora el impacto en la interfaz para orientar su comprobación.
