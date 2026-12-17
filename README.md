<div align="center">
  <a href="https://portfolio.raclos.es/"><img src="banner.jpg" alt="Carlos Sanz Tomero, backend con Java y Spring Boot: Ascension, LoopDeck, PorrApp y Portfolio Tracker en el móvil" width="100%"></a>

  **[Portfolio](https://portfolio.raclos.es/)** · **[LinkedIn](https://www.linkedin.com/in/carlos-sanz-tomero/)** · **[Contacto](mailto:raclosdev@gmail.com)**
</div>

Soy **Carlos Sanz Tomero**, ingeniero de software con foco en **Java, Spring Boot y backend**. Trabajo con reglas de negocio, transacciones e integraciones; en mis proyectos personales también desarrollo la interfaz y mantengo el despliegue.

Estos cuatro proyectos permiten recorrer el producto y después revisar cómo está construido. Los README incluyen funcionalidades, decisiones técnicas, código relevante y puesta en marcha. Las capturas salen de la demo pública de cada app, la misma que puedes abrir sin registrarte.

## Ascension · entrenamiento, nutrición y seguimiento de atletas

<a href="https://github.com/RaclosDev/ascension-tracker"><img src="projects/ascension.jpg" alt="Ascension: inicio del atleta con su peso, revisión semanal del entrenador con sus alumnos y resumen de entrenos" width="100%"></a>

Registro de series, cargas y comidas, con un **espacio de entrenador** para gestionar atletas, seguimientos semanales y planes. Incluye estimación nutricional por foto con Gemini y acceso con Google, correo o passkeys.

**Para revisar en el código:** conservación del entreno en IndexedDB, escrituras idempotentes, permisos entre entrenador y atleta y tareas de notificación coordinadas en PostgreSQL.

`Java 21` · `Spring Boot` · `React 19` · `TypeScript` · `PostgreSQL` · `PWA`

**[Probar la demo](https://ascension.raclos.es/demo)** · [Código y recorrido](https://github.com/RaclosDev/ascension-tracker) · [Arquitectura](https://github.com/RaclosDev/ascension-tracker/blob/main/docs/arquitectura.md)

## LoopDeck · estudiar con continuidad

<a href="https://github.com/RaclosDev/loopdeck"><img src="projects/loopdeck.jpg" alt="LoopDeck: mazos pendientes, centro de estudio de un mazo y repaso de una tarjeta" width="100%"></a>

Flashcards con repetición espaciada **FSRS-5**, apuntes DOCX, tests y tutor con IA contextualizado por mazo. El estudio, los apuntes y el repaso comparten un mismo espacio.

**Para revisar en el código:** programación de repasos, intervalos manuales, persistencia del estado de estudio e integración de Gemini desde el servidor.

`Java 21` · `Spring Boot` · `React 19` · `TypeScript` · `PostgreSQL` · `Playwright`

**[Probar la demo](https://loopdeck.raclos.es/demo)** · [Código y recorrido](https://github.com/RaclosDev/loopdeck) · [Arquitectura](https://github.com/RaclosDev/loopdeck/blob/main/docs/arquitectura.md)

## PorrApp · ligas, predicciones y torneos

<a href="https://github.com/RaclosDev/porrApp"><img src="projects/porrapp.jpg" alt="PorrApp: liga de LaLiga con la jornada, podio de la porra del Mundial y torneo de póker de la peña" width="100%"></a>

Ligas privadas con predicciones por jornada: LaLiga, el Mundial con su cuadro hasta la final, veladas de UFC y competiciones propias. Además incluye **ligas de póker** con reloj de ciegas y estadísticas, y marcadores de juegos de mesa. La demo pública se puede recorrer sin registro.

**Para revisar en el código:** cálculo de puntos en el backend, formatos de competición, cierre de predicciones y actualización del ranking por WebSocket.

`Java 21` · `Spring Boot` · `React 19` · `TypeScript` · `PostgreSQL` · `WebSocket`

**[Probar la demo](https://porrapp.app/demo)** · [Código y recorrido](https://github.com/RaclosDev/porrApp) · [Arquitectura](https://github.com/RaclosDev/porrApp/blob/main/docs/arquitectura.md)

## Portfolio Tracker · de la vigilancia a la cartera

<a href="https://github.com/RaclosDev/portfolio-tracker"><img src="projects/portfolio-tracker.jpg" alt="Portfolio Tracker en escritorio: lista de vigilancia con niveles de compra y gráfica de velas de NVIDIA con tus precios" width="100%"></a>

Listas de vigilancia de acciones, ETF y fondos, niveles de compra y una cartera calculada desde compras, ventas, dividendos y traspasos. Incluye buscador por nombre o ISIN, avisos push, importación de Excel, tema oscuro y copias de seguridad. La **demo pública** se recorre sin registro, con una cartera ficticia.

**Para revisar en el código:** cálculo de lotes FIFO separado de la presentación, cadena de proveedores de mercado con caché, copias y restauración de la cartera, y migraciones Flyway probadas con Testcontainers.

`Java 21` · `Spring Boot` · `React 19` · `TypeScript` · `PostgreSQL` · `PWA`

**[Probar la demo](https://cartera.raclos.es/demo)** · [Código y recorrido](https://github.com/RaclosDev/portfolio-tracker) · [Arquitectura](https://github.com/RaclosDev/portfolio-tracker/blob/main/docs/arquitectura.md)

## Cómo trabajo

Parto del problema de uso y llevo las reglas al backend: validación, permisos, transacciones y pruebas. Desarrollo los clientes en React y TypeScript, y mantengo las migraciones, contenedores y comprobaciones de GitHub Actions que necesita cada proyecto.

Mi experiencia profesional está centrada en backend, microservicios e infraestructura financiera. Estos repositorios muestran además mi trabajo de producto: desde el modelo de datos hasta una interfaz que se puede utilizar en el móvil.

[Ver el portfolio y probar las demos](https://portfolio.raclos.es/) · [Hablemos por LinkedIn](https://www.linkedin.com/in/carlos-sanz-tomero/) · [raclosdev@gmail.com](mailto:raclosdev@gmail.com)
