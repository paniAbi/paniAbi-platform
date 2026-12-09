# [#34] Unificar la edición de un producto y sus cambios

Tarjeta de Trello: https://trello.com/c/UcSpZ7xJ

## 1. Qué cambia para Abril

- **Hoy:** algunas opciones para editar un producto están separadas y tienen distintos controles de guardado.
- **Después de esta tarjeta:** al abrir la edición verá juntos nombre, precio, categoría y disponibilidad, y podrá guardar uno o varios cambios con un solo botón.
- **Por qué le importa a la panadería:** será más fácil saber qué está editando y si se guardaron todos los cambios.

## 2. Comportamiento esperado

| Situación | Qué ve o puede hacer Abril |
| --------- | -------------------------- |
| Consulta la lista de productos | Ve el nombre y el estado “Disponible” o “No disponible”, expresado con palabras. |
| Abre “Editar producto” | Ve un título como “Editar: Budín de limón” y los valores actuales de nombre, precio, categoría y disponibilidad, todos juntos. |
| Edita uno o varios datos | Puede cambiar los que necesite y usar un único botón “Guardar cambios”; al guardar se aplican todos juntos. “Cancelar” se distingue claramente. |
| Cambia el precio | Antes de guardar ve el precio anterior y el nuevo. Si confirma, se guardan todos los cambios; si cancela, no se guarda ninguno y puede seguir editando. |
| Cambia la categoría | Elige una categoría existente o “Sin categoría” en un desplegable. Al guardar ve un mensaje con el destino y una opción para ir allí. |
| Elige una categoría desactivada | La categoría se identifica como desactivada. Antes de guardar se avisa que el producto no se verá en la página pública mientras permanezca allí y que su disponibilidad individual no cambia. También puede conservar una categoría desactivada que ya tenía. |
| Cambia la disponibilidad | Puede elegir “Disponible” o “No disponible” y guardarlo junto con los demás datos. |
| Intenta salir con cambios sin guardar | Ve un aviso y puede seguir editando o descartar todos los cambios. |
| Escribe un nombre vacío o repetido, un precio inválido o falla el guardado | Ve un aviso claro junto al dato cuando corresponda y conserva lo escrito para corregirlo o volver a intentarlo. |
| Abre la edición en computadora o celular | Encuentra los controles y avisos de forma clara y puede completar la edición. |

## 3. Qué cambia respecto de hoy

Se reúnen las opciones existentes de edición, categoría y disponibilidad en una sola sección con un guardado común. Se mantienen las reglas existentes de nombres y precios.

## 4. Qué vamos a probar

- [ ] Ver los cuatro datos y los estados “Disponible” y “No disponible” expresados claramente.
- [ ] Cambiar un dato y varios juntos, guardar una vez y comprobar que todos se conservan sin afectar otros productos.
- [ ] Cambiar un precio y comprobar el anterior y el nuevo, incluidos precios con y sin centavos.
- [ ] Cancelar la confirmación del precio y comprobar que no se guarda ningún cambio y que Abril puede seguir editando; confirmar y comprobar que se guardan todos.
- [ ] Mover un producto a otra categoría y a “Sin categoría”, comprobar el mensaje de destino y usar la opción para ir allí.
- [ ] Elegir y conservar una categoría desactivada, ver el aviso antes de guardar y comprobar que la disponibilidad individual no cambia y que el producto no se ve en la página pública mientras permanece allí.
- [ ] Salir sin guardar y elegir seguir editando o descartar; comprobar que los cambios descartados no se aplican.
- [ ] Mostrar avisos por nombres vacíos o repetidos, precios inválidos y fallos al guardar, sin perder lo escrito ni guardar parcialmente.
- [ ] Comprobar los controles y mensajes en computadora y celular. Proponer a Abril que pruebe tareas en su celular sin indicarle dónde tocar y observar dónde duda.

## 5. Cómo lo comprueba Abril

1. En la página local, entra a la administración con la cuenta de prueba y abre un producto inventado “TEST - Budín de limón”.
2. Comprueba que ve juntos nombre, precio, categoría y disponibilidad. Cambia varios datos y guarda una vez; vuelve a abrir el producto y verifica los cambios.
3. Cambia el precio y otro dato, comprueba los valores anterior y nuevo, cancela y verifica que puede seguir editando. Luego confirma y comprueba que se guardaron juntos.
4. Mueve el producto a una categoría inventada, revisa el mensaje y va al destino. Repite la prueba con “Sin categoría” y con una categoría desactivada, comprobando el aviso y la página pública.
5. Intenta salir con cambios sin guardar, primero sigue editando y después descarta. Prueba un nombre repetido y un precio inválido, revisando los avisos y lo que quedó escrito.
6. Repite las acciones en computadora y celular, y verifica que los estados y controles se entienden.

## 6. Pasos

1. Mostrar juntos el nombre, el precio, la categoría y la disponibilidad del producto y guardar sus cambios en conjunto.
2. Mostrar los avisos y confirmaciones al cambiar el precio, salir sin guardar o corregir datos inválidos.
3. Aclarar el destino al mover un producto y permitir ir a la categoría elegida.
4. Mostrar claramente los estados de disponibilidad y los avisos para categorías desactivadas.

## 7. Información nueva para guardar

No. Se utilizan los datos existentes del producto y el estado de categoría previsto en la tarjeta 21.

## 8. Fuera de esta tarjeta

- Agregar fotos, descripciones u otras características nuevas al producto.
- Crear o editar categorías y definir su visibilidad pública: tarjeta 21.
- Crear tamaños y presentaciones: tarjeta 28.

## 9. Riesgos para el negocio

- Si se guarda solo una parte de la edición, Abril podría creer que todos sus cambios se aplicaron. Las confirmaciones y los errores deben conservar o guardar todos los cambios juntos, según corresponda.
- Al elegir una categoría desactivada, el producto deja de verse públicamente aunque su estado individual no cambie; el aviso debe explicar ambas cosas.
- Las tarjetas 21 y 28 también cambian la edición de productos. Si alguna empieza mientras la otra está en curso, avisaremos a Mauricio para que decida el orden.

## 10. Preguntas abiertas para Abril

Ninguna.

## 11. Cambios después de la aprobación

Ninguno.
