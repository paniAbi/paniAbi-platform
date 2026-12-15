# [#21] Editar y desactivar o reactivar categorías

Tarjeta de Trello: https://trello.com/c/yaSPnNFT/21-editar-y-desactivar-reactivar-categor%C3%ADas

## 1. Qué cambia para Abril

- **Hoy:** Abril puede crear categorías y organizar productos, pero no cambiar el nombre de una categoría ni desactivarla temporalmente.
- **Después de esta tarjeta:** podrá editar el nombre y el estado de una categoría, conservando sus productos y su información. Una categoría desactivada seguirá disponible para administrarla y reactivarla.
- **Por qué le importa a la panadería:** podrá adaptar su oferta, por ejemplo al terminar una temporada, sin borrar productos ni volver a cargarlos.

## 2. Comportamiento esperado

| Situación | Qué ve o puede hacer Abril |
| --------- | -------------------------- |
| Abre “Editar categoría: Tortas” | Ve juntos el nombre y el estado “Activa” o “Desactivada”, con un único botón “Guardar cambios”. |
| Cambia “Tortas” por “Tortas y tartas” | Guarda el nombre; los mismos productos permanecen en la categoría con todos sus datos. |
| Corrige “budines” a “Budines” en la misma categoría | Puede guardar la corrección sin que se considere repetida de sí misma. |
| Intenta usar un nombre de otra categoría, incluso si cambia mayúsculas, tildes, signos o espacios de más | Ve un aviso y no se guarda el nombre repetido, con la misma regla que al crear categorías. |
| Intenta guardar un nombre vacío, de solo signos o de más de 50 caracteres | Ve un aviso claro y puede corregir lo escrito sin perderlo. |
| Desactiva una categoría | Antes de aplicar los cambios ve cuántos productos individualmente disponibles tiene y se le advierte que todos sus productos dejarán de verse en la página pública; puede confirmar o cancelar. |
| Cancela la desactivación después de cambiar también el nombre | Ningún cambio se aplica y puede seguir editando. |
| La categoría está desactivada | En la administración sigue visible e identificada como desactivada; Abril puede abrirla, editarla y reorganizar sus productos sin reactivarla. |
| Crea un producto en una categoría desactivada o elige una como destino al editar un producto | Puede hacerlo; se le avisa antes de guardar que el producto no se verá públicamente mientras permanezca en esa categoría y que su disponibilidad individual no cambia por la categoría. |
| Reactiva una categoría | Conserva los productos y sus datos; un producto marcado individualmente como no disponible sigue no disponible. |

Ejemplo de aviso: “Hay 3 productos disponibles en esta categoría. Al desactivarla, la categoría y todos sus productos dejarán de verse en la página pública. Su disponibilidad individual no cambiará.” Esto incluye los productos marcados como no disponibles.

## 3. Qué cambia respecto de hoy

Se agrega la posibilidad de renombrar y desactivar o reactivar categorías. No se borran ni se trasladan productos automáticamente. La página pública ocultará la categoría desactivada y todos sus productos asociados; los productos sin categoría no se ocultan por este cambio.

## 4. Qué vamos a probar

- [ ] Renombrar una categoría conservando sus productos, nombres, precios, categorías y disponibilidad individual.
- [ ] Permitir corregir la escritura del propio nombre y avisar cuando coincide con otra categoría según la regla acordada, incluyendo mayúsculas, tildes, signos y espacios de más.
- [ ] Rechazar nombres vacíos o de solo signos con un aviso claro, sin perder lo escrito.
- [ ] Al editar, guardar un nombre de 50 caracteres y mostrar el aviso para uno de 51, sin perder lo escrito.
- [ ] Al crear o renombrar una categoría, avisar si su nombre coincide con una categoría desactivada.
- [ ] Desactivar una categoría vacía y mostrar que ningún producto disponible queda afectado.
- [ ] En una categoría con productos disponibles y no disponibles, contar solo los disponibles en el aviso y aclarar que todos quedarán ocultos.
- [ ] Cancelar la desactivación sin aplicar ningún cambio, conservando la edición del nombre para continuar.
- [ ] Confirmar la desactivación y distinguir la categoría como desactivada en la administración.
- [ ] Mantener administrables las categorías desactivadas y permitir mover sus productos con la función existente.
- [ ] Permitir crear un producto en una categoría desactivada y elegirla como destino al editar o mover un producto, mostrando antes de guardar el aviso de que no será visible públicamente y conservando su disponibilidad individual.
- [ ] Reactivar una categoría sin cambiar los datos ni la disponibilidad individual de sus productos.
- [ ] Conservar el nombre y el estado de la categoría al volver a abrir la página.
- [ ] Ocultar la categoría desactivada y todos sus productos en la página pública; los productos sin categoría siguen visibles. Comprobar qué se ve al reactivarla o al mover productos a una categoría activa.
- [ ] Mostrar avisos claros en español y comprobar que la edición sea comprensible en computadora y celular.

## 5. Cómo lo comprueba Abril

1. En su página local, entra a la administración con la cuenta de prueba. Crea una categoría inventada “TEST - Tortas” y agrega productos inventados, uno disponible y otro no disponible.
2. Abre “Editar categoría”, cambia su nombre por “TEST - Tortas y tartas” y comprueba que sus productos siguen dentro con los mismos datos.
3. Intenta desactivarla y revisa la advertencia. Cancela y comprueba que no se aplicaron los cambios; vuelve a intentarlo y confirma.
4. Comprueba que la categoría sigue identificada en la administración y que puede mover uno de sus productos a una categoría activa.
5. Crea o mueve un producto inventado a la categoría desactivada y comprueba el aviso antes de guardar.
6. Abre la página pública local y comprueba que la categoría desactivada y los productos que siguen en ella no aparecen, mientras los productos sin categoría siguen visibles. Comprueba el producto movido según su disponibilidad individual.
7. Reactiva la categoría y verifica que los productos conservan sus datos y estados individuales.

## 6. Pasos

1. Permitir que cada categoría tenga estado activo o desactivado, conservando sus productos.
2. Permitir editar nombre y estado desde una sola sección, con avisos para nombres inválidos o repetidos.
3. Mostrar la advertencia y pedir confirmación antes de desactivar, conservando la edición si Abril cancela.
4. Reflejar la desactivación en la página pública y comprobar qué se ve al reactivarla.
5. Permitir elegir una categoría desactivada al crear o mover un producto, mostrando el aviso antes de guardar.

## 7. Información nueva para guardar

Cada categoría tiene un estado: activa o desactivada. Las categorías ya existentes comienzan activas. Este estado no cambia la disponibilidad individual, los datos ni la categoría asignada a sus productos.

## 8. Fuera de esta tarjeta

- Crear categorías o mover productos ya existe por la tarjeta 18; esta tarjeta contempla poder elegir categorías desactivadas y mostrar el aviso correspondiente al crear o mover productos.
- Cambiar la disponibilidad individual de productos: corresponde a la tarjeta 17.
- Borrar o fusionar categorías o productos, o trasladarlos automáticamente.
- Diseñar el catálogo público completo o crear el historial de pedidos y ventas.
- Unificar la edición de productos: propuesta en la tarjeta 34, coordinada con las decisiones de esta tarjeta.

## 9. Riesgos para el negocio

- Una desactivación podría ocultar productos que Abril todavía quiere ofrecer. Se advierte el alcance antes de confirmar.
- Los productos no disponibles también se muestran en la página pública actual: el aviso no debe dar a entender que seguirán visibles si se ocultan todos los productos de la categoría.

## 10. Preguntas abiertas para Abril

Ninguna. Abril confirmó que quiere poder elegir una categoría desactivada al crear o editar un producto.

## 11. Cambios después de la aprobación

Ninguno.
