# [#21] Editar y desactivar o reactivar categorías

Tarjeta de Trello: https://trello.com/c/yaSPnNFT/21-editar-y-desactivar-reactivar-categor%C3%ADas

## 1. Qué cambia para Abril

- **Hoy:** Abril puede crear categorías y organizar productos, pero no cambiar el nombre de una categoría ni desactivarla temporalmente.
- **Después de esta tarjeta:** podrá editar el nombre y el estado de una categoría, conservando sus productos y su información. Una categoría desactivada seguirá disponible para administrarla y reactivarla.
- **Por qué le importa a la panadería:** podrá adaptar su oferta, por ejemplo al terminar una temporada, sin borrar productos ni volver a cargarlos.

## 2. Comportamiento esperado

La advertencia con la cantidad de productos disponibles, su alcance en la página pública, la regla de nombres repetidos y la necesidad de un límite de caracteres se proponen para confirmación de Mauricio en la sección 10.

| Situación | Qué ve o puede hacer Abril |
| --------- | -------------------------- |
| Abre “Editar categoría: Tortas” | Ve juntos el nombre y el estado “Activa” o “Desactivada”, con un único botón “Guardar cambios”. |
| Cambia “Tortas” por “Tortas y tartas” | Guarda el nombre; los mismos productos permanecen en la categoría con todos sus datos. |
| Corrige “budines” a “Budines” en la misma categoría | Puede guardar la corrección sin que se considere repetida de sí misma. |
| Intenta usar un nombre de otra categoría, incluso si cambia mayúsculas, tildes, signos o espacios de más | Ve un aviso y no se guarda el nombre repetido, con la misma regla que al crear categorías. |
| Intenta guardar un nombre vacío o de solo signos | Ve un aviso claro y puede corregir lo escrito sin perderlo. Actualmente las categorías también tienen un máximo de 50 caracteres; se consulta a Mauricio si debe mantenerse o quitarse al crear y editar. |
| Desactiva una categoría | Antes de aplicar los cambios ve una advertencia y puede confirmar o cancelar. Como propuesta, se informa cuántos productos individualmente disponibles quedarán afectados y que todos los productos de la categoría dejarían de verse en la página pública. |
| Cancela la desactivación después de cambiar también el nombre | Ningún cambio se aplica y puede seguir editando. |
| La categoría está desactivada | En la administración sigue visible e identificada como desactivada; Abril puede abrirla, editarla y reorganizar sus productos sin reactivarla. |
| Reactiva una categoría | Conserva los productos y sus datos; un producto marcado individualmente como no disponible sigue no disponible. |

Ejemplo de aviso propuesto: “Hay 3 productos disponibles en esta categoría. Al desactivarla, la categoría y todos sus productos dejarán de verse en la página pública. Su disponibilidad individual no cambiará.” La cantidad y la ocultación pública esperan confirmación de Mauricio.

## 3. Qué cambia respecto de hoy

Se agrega la posibilidad de renombrar y desactivar o reactivar categorías. No se borran ni se trasladan productos automáticamente. Como propuesta para Mauricio, la página pública ocultará la categoría desactivada y todos sus productos asociados.

## 4. Qué vamos a probar

- [ ] Renombrar una categoría conservando sus productos, nombres, precios, categorías y disponibilidad individual.
- [ ] Permitir corregir la escritura del propio nombre y avisar cuando coincide con otra categoría según la regla acordada, incluyendo mayúsculas, tildes, signos y espacios de más.
- [ ] Rechazar nombres vacíos o de solo signos con un aviso claro, sin perder lo escrito.
- [ ] Probar nombres de 50 y más de 50 caracteres al crear y editar según lo que confirme Mauricio, y comprobar que los nombres largos se vean bien.
- [ ] Desactivar una categoría vacía y mostrar que ningún producto disponible queda afectado, si Mauricio confirma el aviso con cantidad.
- [ ] En una categoría con productos disponibles y no disponibles, contar solo los disponibles en el aviso y aclarar que todos quedarían ocultos, si Mauricio confirma ambos puntos.
- [ ] Cancelar la desactivación sin aplicar ningún cambio, conservando la edición del nombre para continuar.
- [ ] Confirmar la desactivación y distinguir la categoría como desactivada en la administración.
- [ ] Mantener administrables las categorías desactivadas y permitir mover sus productos con la función existente.
- [ ] Reactivar una categoría sin cambiar los datos ni la disponibilidad individual de sus productos.
- [ ] Conservar el nombre y el estado de la categoría al volver a abrir la página.
- [ ] Si Mauricio confirma el alcance público, ocultar la categoría desactivada y todos sus productos en la página pública y comprobar su visualización al reactivarla o al mover productos a una categoría activa.
- [ ] Mostrar avisos claros en español y comprobar que la edición sea comprensible en computadora y celular.

## 5. Cómo lo comprueba Abril

1. En su página local, entra a la administración con la cuenta de prueba. Crea una categoría inventada “TEST - Tortas” y agrega productos inventados, uno disponible y otro no disponible.
2. Abre “Editar categoría”, cambia su nombre por “TEST - Tortas y tartas” y comprueba que sus productos siguen dentro con los mismos datos.
3. Intenta desactivarla y revisa la advertencia propuesta. Cancela y comprueba que no se aplicaron los cambios; vuelve a intentarlo y confirma.
4. Comprueba que la categoría sigue identificada en la administración y que puede mover uno de sus productos a una categoría activa.
5. Si Mauricio confirma el alcance público, abre la página pública local y comprueba que la categoría desactivada y los productos que siguen en ella no aparecen. Comprueba el producto movido según su disponibilidad individual.
6. Reactiva la categoría y verifica que los productos conservan sus datos y estados individuales.

## 6. Pasos

1. Permitir que cada categoría tenga estado activo o desactivado, conservando sus productos.
2. Permitir editar nombre y estado desde una sola sección, con avisos para nombres inválidos o repetidos.
3. Mostrar la advertencia y pedir confirmación antes de desactivar, conservando la edición si Abril cancela.
4. Si Mauricio lo confirma, reflejar la desactivación en la página pública y comprobar qué se ve al reactivarla.

## 7. Información nueva para guardar

Cada categoría tiene un estado: activa o desactivada. Las categorías ya existentes comienzan activas. Este estado no cambia la disponibilidad individual, los datos ni la categoría asignada a sus productos.

## 8. Fuera de esta tarjeta

- Crear categorías o mover productos: esas funciones ya existen por la tarjeta 18.
- Cambiar la disponibilidad individual de productos: corresponde a la tarjeta 17.
- Borrar o fusionar categorías o productos, o trasladarlos automáticamente.
- Diseñar el catálogo público completo o crear el historial de pedidos y ventas.
- Unificar la edición de productos: propuesta en la tarjeta 34, coordinada con las decisiones de esta tarjeta.

## 9. Riesgos para el negocio

- Una desactivación podría ocultar productos que Abril todavía quiere ofrecer. Se propone advertir el alcance antes de confirmar.
- Los productos no disponibles también se muestran en la página pública actual: el aviso no debe dar a entender que seguirán visibles si se ocultan todos los productos de la categoría.
- La visibilidad pública y el aviso con cantidad deben ser confirmados por Mauricio antes de construir.

## 10. Preguntas abiertas para Abril

Ninguna por ahora.

### Propuestas para Mauricio

1. ¿Esta tarjeta oculta en la página pública una categoría desactivada y todos sus productos asociados, sin esperar a la tarjeta 26?
2. ¿El aviso previo indica cuántos productos individualmente disponibles quedarán afectados y aclara que se ocultarán todos los productos de la categoría?
3. Al renombrar, ¿aplicamos la misma regla de nombres repetidos que al crear categorías, permitiendo corregir el nombre de la propia categoría?
4. Actualmente los nombres de categorías admiten hasta 50 caracteres, mientras que los de productos no tienen un límite. ¿Conviene mantener ese máximo en las categorías o quitarlo también para ellas? Si se quita, ¿corresponde hacerlo al crear y al editar dentro de esta tarjeta?

## 11. Cambios después de la aprobación

Ninguno.
