# [#34] Unificar la edición de un producto y sus cambios

Tarjeta de Trello: https://trello.com/c/UcSpZ7xJ

## 1. Qué cambia para Abril

- **Hoy:** algunas opciones para editar un producto están separadas y tienen distintos controles de guardado.
- **Después de esta tarjeta:** al abrir la edición verá juntos nombre, precio, categoría y disponibilidad. Se propone que un solo botón guarde también los cambios pendientes en tamaños y presentaciones.
- **Por qué le importa a la panadería:** será más fácil saber qué está editando y si se guardaron todos los cambios.

## 2. Comportamiento esperado

| Situación | Qué ve o puede hacer Abril |
| --------- | -------------------------- |
| Consulta la lista de productos | Ve el nombre y el estado “Disponible” o “No disponible”, expresado con palabras. |
| Abre “Editar producto” | Ve un título como “Editar: Budín de limón” y los valores actuales de nombre, precio, categoría y disponibilidad, todos juntos. |
| El producto tiene tamaños o presentaciones | Puede encontrar la sección “Tamaños y presentaciones” que incorpora la tarjeta 28 y consultar y editar sus presentaciones y estados. Se propone guardar estos cambios junto con los datos generales. |
| Edita uno o varios datos | Puede cambiar los que necesite y usar un único botón “Guardar cambios”; al guardar se aplican todos juntos. “Cancelar” se distingue claramente. |
| Cambia el precio | Antes de guardar ve el precio anterior y el nuevo. Si confirma, se guardan todos los cambios; si cancela, no se guarda ninguno y puede seguir editando. |
| Cambia la categoría | Elige una categoría existente o “Sin categoría” en un desplegable. Al guardar ve un mensaje con el destino y una opción para ir allí. |
| Elige una categoría desactivada | La categoría se identifica como desactivada. Antes de guardar se avisa que el producto no se verá en la página pública mientras permanezca allí y que su disponibilidad individual no cambia. También puede conservar una categoría desactivada que ya tenía. |
| Cambia la disponibilidad | Puede elegir “Disponible” o “No disponible” y guardarlo junto con los demás datos. |
| Intenta salir con cambios sin guardar | Ve un aviso y puede seguir editando o descartar todos los cambios. |
| Escribe un nombre vacío o repetido, un precio inválido o falla el guardado | Ve un aviso claro junto al dato cuando corresponda y conserva lo escrito para corregirlo o volver a intentarlo. |
| Hay un dato inválido en una presentación | Ve un aviso que le permite identificar la presentación y el dato que necesita corregir. Se propone conservar toda la edición y no guardar ningún cambio hasta corregirlo. |
| Se guardan los cambios | Ve una confirmación clara de que se guardó todo lo editado. |
| Abre la edición en computadora o celular | Encuentra los controles y avisos de forma clara y puede completar la edición. |

## 3. Qué cambia respecto de hoy

Se reúnen las opciones existentes de edición, categoría y disponibilidad en una sola sección. Se propone un guardado común que incluya también las presentaciones; se mantienen las reglas existentes de nombres y precios.

## 4. Qué vamos a probar

- [ ] Ver los cuatro datos y los estados “Disponible” y “No disponible” expresados claramente.
- [ ] Encontrar “Tamaños y presentaciones” al editar un producto; comprobar que sus datos y estados se conservan y que también se puede usar un producto sin presentaciones.
- [ ] Comprobar que la edición de una presentación conserva sus avisos y su disponibilidad según la tarjeta 28, incluidos el aviso al desactivar la última presentación disponible y la visibilidad pública del producto.
- [ ] Cambiar un dato y varios juntos, guardar una vez y comprobar que todos se conservan sin afectar otros productos.
- [ ] Según se apruebe la propuesta, cambiar datos generales y datos de una o varias presentaciones, guardar una vez y comprobar que se conservan todos los cambios.
- [ ] Según se apruebe la propuesta, si una presentación tiene un dato inválido, identificar dónde está el error, conservar toda la edición y comprobar que no se guardó ningún cambio.
- [ ] Comprobar que una confirmación indique que se guardó todo y que, al descartar, se descarten tanto los cambios generales como los de presentaciones.
- [ ] Cambiar un precio y comprobar el anterior y el nuevo, incluidos precios con y sin centavos.
- [ ] Cancelar la confirmación del precio y comprobar que no se guarda ningún cambio y que Abril puede seguir editando; confirmar y comprobar que se guardan todos.
- [ ] Mover un producto a otra categoría y a “Sin categoría”, comprobar el mensaje de destino y usar la opción para ir allí.
- [ ] Elegir y conservar una categoría desactivada, ver el aviso antes de guardar y comprobar que la disponibilidad individual no cambia y que el producto no se ve en la página pública mientras permanece allí.
- [ ] Salir sin guardar y elegir seguir editando o descartar; comprobar que los cambios descartados no se aplican.
- [ ] Mostrar avisos por nombres vacíos o repetidos, precios inválidos y fallos al guardar, sin perder lo escrito ni guardar parcialmente.
- [ ] Comprobar los controles y mensajes en computadora y celular. Proponer a Abril que pruebe tareas en ambas pantallas sin indicarle dónde tocar y observar dónde duda.

## 5. Cómo lo comprueba Abril

1. En la página local, entra a la administración con la cuenta de prueba y abre un producto inventado “TEST - Budín de limón”.
2. Comprueba que ve juntos nombre, precio, categoría y disponibilidad. Cambia varios datos y guarda una vez; vuelve a abrir el producto y verifica los cambios.
3. Cambia el precio y otro dato, comprueba los valores anterior y nuevo, cancela y verifica que puede seguir editando. Luego confirma y comprueba que se guardaron juntos.
4. Mueve el producto a una categoría inventada, revisa el mensaje y va al destino. Repite la prueba con “Sin categoría” y con una categoría desactivada, comprobando el aviso y la página pública.
5. Intenta salir con cambios sin guardar, primero sigue editando y después descarta. Prueba un nombre repetido y un precio inválido, revisando los avisos y lo que quedó escrito.
6. Busca “Tamaños y presentaciones”, abre una presentación inventada y comprueba que conserva sus datos y avisos. Si se aprueba la propuesta, cambia el nombre del producto y los datos de una presentación, guarda una vez y comprueba ambos cambios. También revisa un producto sin presentaciones.
7. Repite las acciones en computadora y celular, y verifica que los estados y controles se entienden.

## 6. Pasos

1. Mostrar juntos el nombre, el precio, la categoría y la disponibilidad del producto y guardar sus cambios en conjunto.
2. Mostrar los avisos y confirmaciones al cambiar el precio, salir sin guardar o corregir datos inválidos.
3. Aclarar el destino al mover un producto y permitir ir a la categoría elegida.
4. Mostrar claramente los estados de disponibilidad y los avisos para categorías desactivadas.
5. Mantener accesible la sección “Tamaños y presentaciones” y, si se aprueba la propuesta, guardar sus cambios junto con los del producto, conservando sus datos, estados y avisos.

## 7. Información nueva para guardar

No. Se utilizan los datos existentes del producto, el estado de categoría previsto en la tarjeta 21 y los tamaños y presentaciones de la tarjeta 28.

## 8. Fuera de esta tarjeta

- Agregar fotos, descripciones u otras características nuevas al producto.
- Crear o editar categorías y definir su visibilidad pública: tarjeta 21.
- Crear tamaños y presentaciones: tarjeta 28.

## 9. Riesgos para el negocio

- Si se guarda solo una parte de la edición, Abril podría creer que todos sus cambios se aplicaron. Las confirmaciones y los errores deben conservar o guardar todos los cambios juntos, según corresponda.
- Al elegir una categoría desactivada, el producto deja de verse públicamente aunque su estado individual no cambie; el aviso debe explicar ambas cosas.
- La tarjeta 28 también cambia la edición de productos. Mauricio decidió construir esta tarjeta después de la 28, teniendo en cuenta su sección de tamaños y presentaciones. Si la tarjeta 21 está en curso cuando se vaya a empezar esta, avisaremos a Mauricio para que decida el orden.
- Los cambios de la edición no deben hacer que las presentaciones pierdan datos, avisos o reglas de disponibilidad.
- La tarjeta 28 contempla un guardado por presentación. Proponemos coordinarlo con un único guardado general, evitando botones que puedan hacer creer a Abril que se guardó todo cuando quedan cambios pendientes.

## 10. Preguntas abiertas para Abril

Ninguna.

### Propuesta para Mauricio

Proponemos que un solo botón “Guardar cambios” aplique todos los cambios pendientes del producto y de sus presentaciones. Si hay un dato inválido o se cancela una confirmación, no se guarda ningún cambio y Abril puede seguir editando; si descarta, se descartan todos. Pedimos revisar esta propuesta y su coordinación con el guardado por presentación previsto en la tarjeta 28.

## 11. Cambios después de la aprobación

Ninguno.
