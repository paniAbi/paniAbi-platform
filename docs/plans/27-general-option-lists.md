# [#27] Crear y editar listas generales de opciones

Tarjeta de Trello: https://trello.com/c/BexYaLP8

## 1. Qué cambia para Abril

- **Hoy:** no puede organizar en la plataforma listas generales de opciones reutilizables, como rellenos o toppings.
- **Después de esta tarjeta:** podrá crear, consultar, renombrar y borrar listas y sus opciones, sin tener que volver a cargarlas para organizar su oferta.
- **Por qué le importa a la panadería:** tendrá sus opciones reunidas y con nombres consistentes, listas para utilizarlas cuando exista la asociación con productos.

## 2. Comportamiento esperado

| Situación | Qué ve o puede hacer Abril |
| --------- | -------------------------- |
| Entra a las listas generales | Ve las listas en orden alfabético, inicialmente cerradas. Puede abrir varias a la vez y volver a cerrarlas tocando sus nombres. |
| Todavía no hay listas | Ve un mensaje que le indica que todavía no hay listas y cómo crear la primera. |
| Abre “Rellenos” | Ve sus opciones una debajo de otra y en orden alfabético. Las acciones para agregar, editar y borrar se distinguen claramente. |
| Crea una lista vacía | La lista se guarda. Al abrirla, ve que todavía no tiene opciones y cómo agregar la primera. |
| Agrega opciones a una lista | Puede guardar nombres como “Dulce de leche”, “12” y “Chocolate 70%”. Las opciones quedan dentro de la lista elegida. |
| Renombra “Rellenos” como “Rellenos para tortas” | Conserva sus opciones y no cambia las demás listas. |
| Renombra una opción | Se actualiza esa opción sin modificar las demás opciones ni las otras listas. Puede corregir la escritura de la misma opción o lista. |
| Intenta repetir una lista o una opción dentro de la misma lista | Ve un aviso y no se guarda el duplicado. Se ignoran mayúsculas, tildes, signos y espacios de más: “Chocolate 70%” y “Chocolate 70” cuentan como iguales. |
| Repite “Dulce de leche” en “Rellenos” y en “Toppings” | Puede guardarlo en ambas porque son listas distintas. |
| Deja un nombre vacío o escribe solo espacios o signos | Ve un aviso claro y conserva lo escrito para corregirlo. Los números solos y los signos acompañados de letras o números se permiten. |
| Escribe un nombre de lista u opción de más de 50 caracteres | Ve un aviso y no se guarda; conserva lo escrito para poder acortarlo. Un nombre de hasta 50 caracteres se puede guardar. |
| Quiere borrar una opción | Ve qué opción se borrará definitivamente y puede cancelar o confirmar. |
| Quiere borrar una lista | Se le advierte que se borrarán definitivamente la lista y todas sus opciones; puede cancelar o confirmar. |
| Vuelve a abrir la administración | Encuentra las listas y opciones guardadas con sus cambios. |

Al guardar se eliminan los espacios sobrantes. La visualización debe ser clara en computadora y celular, con avisos en español y botones de guardar y borrar fáciles de distinguir.

## 3. Qué cambia respecto de hoy

Se agrega un lugar para administrar listas generales y sus opciones. En esta tarjeta todavía no se asignan a productos ni aparecen como elecciones para clientes.

## 4. Qué vamos a probar

- [ ] Crear una lista vacía, volver a abrirla y agregarle opciones después.
- [ ] Cuando todavía no hay listas, mostrar un mensaje que explique cómo crear la primera.
- [ ] Mostrar listas y opciones por orden alfabético, inicialmente cerradas, y permitir abrir y cerrar varias listas a la vez.
- [ ] Crear opciones en la lista elegida y mantenerlas al recargar o volver a abrir la administración.
- [ ] Renombrar una lista conservando sus opciones y renombrar una opción sin alterar las demás.
- [ ] Rechazar nombres repetidos entre listas y dentro de una lista ignorando mayúsculas, tildes, signos y espacios de más, y permitir la misma opción en listas distintas.
- [ ] Permitir corregir la escritura del nombre de la propia lista u opción sin tratarla como duplicado.
- [ ] Aceptar “12” y “Chocolate 70%”; considerar “Chocolate 70%” y “Chocolate 70” iguales dentro de una misma lista, según confirmó Abril.
- [ ] Rechazar nombres vacíos, solo de espacios o solo de signos, con avisos claros y sin perder lo escrito.
- [ ] Normalizar los espacios sobrantes al guardar.
- [ ] Guardar nombres de 50 caracteres y avisar para nombres de 51, tanto en listas como en opciones, conservando lo escrito para corregirlo.
- [ ] Cancelar el borrado de una lista u opción sin perder datos; confirmar y comprobar que se borra únicamente lo anunciado, incluidas las opciones de una lista borrada.
- [ ] Comprobar que las acciones de agregar, editar, guardar y borrar sean distinguibles y usables en computadora y celular.

## 5. Cómo lo comprueba Abril

1. En la página local, entra a la administración con la cuenta de prueba y abre las listas generales de opciones. Si todavía no hay listas, comprueba el mensaje y cómo crear la primera.
2. Crea las listas inventadas “TEST - Rellenos” y “TEST - Toppings”, deja una vacía y comprueba que ambas se pueden abrir a la vez.
3. Agrega opciones inventadas, comprueba el orden alfabético y prueba el mismo nombre en listas distintas y un nombre repetido dentro de una lista.
4. Renombra una lista y una opción, vuelve a abrirlas y verifica que las demás opciones siguen allí.
5. Intenta borrar una opción y una lista: primero cancela y comprueba que siguen; después confirma y comprueba que se eliminó lo anunciado.
6. Revisa en computadora y celular si puede encontrar y entender las acciones sin ayuda.

## 6. Pasos

1. Permitir crear y consultar listas generales, incluso cuando están vacías.
2. Permitir agregar y consultar opciones dentro de cada lista.
3. Permitir renombrar listas y opciones, con avisos para nombres inválidos o repetidos.
4. Permitir borrar listas u opciones con una confirmación clara.

## 7. Información nueva para guardar

Se guardan listas generales con un nombre y sus opciones, cada una con su nombre. Una lista puede estar vacía. No hay nombres repetidos entre listas ni dentro de la misma lista; una opción puede tener el mismo nombre que otra de una lista diferente. Se conserva la escritura elegida por Abril, sin espacios sobrantes.

## 8. Fuera de esta tarjeta

- Asociar listas u opciones a productos o tamaños; configurar tamaños corresponde a la tarjeta 28 y la asociación a una tarjeta posterior.
- Desactivar o reactivar listas u opciones: corresponde a la tarjeta 32. Borrar no reemplaza esa función temporal.
- Configurar cantidades, opciones obligatorias o incompatibilidades; permitir la elección del cliente; calcular costos o precios.
- Implementar el historial de pedidos o avisos sobre productos asociados, que corresponden a etapas posteriores.

## 9. Riesgos para el negocio

- Borrar una lista elimina definitivamente sus opciones. El aviso debe explicar esta consecuencia antes de confirmar.
- Hasta que exista la desactivación (tarjeta 32), si Abril solo quiere dejar de ofrecer algo por un tiempo, no tiene que borrarlo: puede dejarlo en la lista, porque todavía no se muestra a los clientes.
- Cuando existan asociaciones a productos e historial de pedidos, otras tarjetas deberán contemplar las consecuencias de cambios y borrados sin reescribir pedidos anteriores.

## 10. Preguntas abiertas para Abril

Ninguna. Abril confirmó que “Chocolate 70%” y “Chocolate 70” pueden considerarse el mismo nombre dentro de una lista.

## 11. Cambios después de la aprobación

Ninguno.
