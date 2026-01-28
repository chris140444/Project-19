# Propuesta de Gestión de Proyectos en Office 365

Esta propuesta detalla la implementación de un sistema de seguimiento de actividades utilizando herramientas integradas de Microsoft 365.

## Herramientas Recomendadas
1. **Microsoft Lists (o SharePoint Lists):** Para el almacenamiento y gestión de los datos. Es flexible, permite vistas personalizadas y se integra perfectamente con Teams.
2. **Power Automate:** Para la automatización de los recordatorios y el control de vencimientos.

## Estructura de la Lista de Actividades
Se recomienda crear una lista con las siguientes columnas:

| Nombre de Columna | Tipo de Dato | Descripción |
| :--- | :--- | :--- |
| **Actividad** | Texto (Línea sencilla) | Nombre de la tarea. |
| **Clasificación 1** | Elección (Choice) | Nivel 1 de pertenencia al proyecto. |
| **Clasificación 2** | Elección (Choice) | Nivel 2 de pertenencia al proyecto. |
| **Clasificación 3** | Elección (Choice) | Nivel 3 de pertenencia al proyecto. |
| **Tipo de Proyecto** | Elección (Choice) | Categoría del proyecto. |
| **Prioridad** | Elección (Choice) | Alta, Media, Baja. |
| **Asignado a** | Persona | Usuario responsable de ejecutar la tarea. |
| **Dueño del Proyecto** | Persona | Responsable general del proyecto. |
| **Estatus** | Elección (Choice) | En tiempo, Por vencer, Finalizado, En proceso, Pendiente. |
| **Fecha Programada** | Fecha y Hora | Fecha límite para la actividad. |

## Automatización de Recordatorios (Power Automate)
Para cumplir con el requisito de los 3 recordatorios, se sugiere un **Flujo Programado (Scheduled Flow)** que se ejecute diariamente.

### Lógica del Flujo:
1. **Recurrencia:** Ejecutar cada mañana (ej. 8:00 AM).
2. **Obtener elementos:** Filtrar la lista por elementos donde el `Estatus` no sea "Finalizado".
3. **Condición de Recordatorio:** Para cada elemento, calcular la diferencia de días entre la `Fecha Programada` y la fecha actual (`utcNow()`).
4. **Envío de Notificaciones:**
   - **Recordatorio 1 (ej. 7 días antes):** Enviar correo y notificación por Teams al "Asignado a" y al "Dueño del Proyecto".
   - **Recordatorio 2 (ej. 3 días antes):** Enviar recordatorio urgente.
   - **Recordatorio 3 (ej. 1 día antes):** Enviar alerta crítica.

### Notificaciones en Teams:
Se recomienda usar la acción "Publicar una tarjeta adaptable como el bot de Flow a un usuario" para que el mensaje sea interactivo y permita ver los detalles de la tarea directamente en Teams.

## Entrada de Datos (Input)
El registro de actividades se puede realizar de tres formas:
1. **Formulario directo de Microsoft Lists:** Rápido y funcional.
2. **Microsoft Forms:** Si se desea una interfaz más limpia para usuarios externos o entradas rápidas.
3. **Power Apps:** Si se requiere una aplicación móvil personalizada con lógica de negocio compleja.
