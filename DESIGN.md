# FIGHTCORE

Interfaz de deportes de combate para registrar peleadores, revisar cruces y preparar carteleras. El inicio presenta el producto; registro y emparejamiento priorizan completar la tarea. La interfaz habla de peleadores: no limita el producto al boxeo.

- Negro carbón y superficies opacas. La fotografía existente se reserva al inicio para que no compita con formularios ni datos.
- Rojo vivo `#ff202b` en marca y énfasis. Acciones en `#e91322`, con contraste 4.58:1 sobre texto blanco, y foco en `#ff3b46`. Evitar los rojos apagados, salmón y coral. Azul y rojo de las esquinas tienen significado deportivo.
- Archivo Black para títulos anchos y pesados; Archivo variable 400–700 para texto, navegación, formularios y datos. Evitar títulos estrechos y el aspecto de interfaz corporativa. Fuentes locales, con sus licencias en `public/fonts`.
- Contenido máximo de 1280 px, márgenes de 48 px en escritorio y 24 px en móvil. Controles de al menos 44 px, formularios con texto de 16 px y foco visible.
- Formularios abiertos y listas con separadores. Evitar cajas decorativas, tarjetas anidadas, avatares de iniciales y estados vacíos con grandes recuadros punteados. Paneles sin redondeo; controles con 2 px de radio. Los combates usan una cabecera y dos regiones de esquina, sin tarjeta redondeada exterior.
- Cambio de página: entrada de 280 ms con barrido lateral, 40 px en escritorio y 24 px en móvil; salida simultánea de 160 ms hacia el lado contrario. La dirección se invierte al volver. El primer acceso entra con revelado vertical de 20 px. Curva `cubic-bezier(0.23, 1, 0.32, 1)`; una sola entrada por pantalla, sin demorar sus controles. Teclado y movimiento reducido omiten la animación.
- Los datos de peleadores permanecen en el navegador. Los ejemplos usados para verificar la interfaz se mantienen en contextos de prueba aislados. Los identificadores internos y las claves de almacenamiento existentes se conservan para mantener compatibilidad.

La revisión visual se hizo en escritorio y móvil y las pruebas cubren anchos de 320, 390, 768, 1024 y 1440 px. El verificador de landing pages de Taste presupone una navegación fija y secciones de pantalla completa; sus avisos sobre esas dos decisiones y las columnas del pie no se aplican al refinamiento de esta aplicación con cabecera en el flujo normal. Su gate de creación no está activo (`GATE: OFF`).
