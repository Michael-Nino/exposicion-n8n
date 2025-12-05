# 📚 GUÍA COMPLETA PARA EXPOSITORES

## Presentación: n8n - Automatización de Flujos de Trabajo

---

## 📋 INFORMACIÓN GENERAL

| Aspecto | Detalle |
|---------|---------|
| **Duración Total** | 25-30 minutos |
| **Número de Diapositivas** | 9 |
| **Expositores** | 2 personas |
| **Formato** | Presentación interactiva HTML |
| **Navegación** | Flechas del teclado, botones, touch |

---

## 👥 DIVISIÓN DE TEMAS

### 🟠 EXPOSITOR 1 - Parte Técnica Fundamental
**Diapositivas: 1 a 5**
**Tiempo aproximado: 12-15 minutos**

| Diapositiva | Tema | Tiempo |
|-------------|------|--------|
| 1 | Introducción | 1-2 min |
| 2 | ¿Qué es n8n? | 3-4 min |
| 3 | Conceptos Clave | 3 min |
| 4 | Arquitectura Técnica | 2-3 min |
| 5 | Nodos e Integraciones | 2-3 min |

### 🟢 EXPOSITOR 2 - Aplicación Práctica
**Diapositivas: 6 a 9**
**Tiempo aproximado: 13-15 minutos**

| Diapositiva | Tema | Tiempo |
|-------------|------|--------|
| 6 | Comparativa con Alternativas | 3-4 min |
| 7 | Casos de Uso Reales | 3-4 min |
| 8 | Demo Práctica | 4-5 min |
| 9 | Conclusiones | 2-3 min |

---

## 🎯 CONTROLES DE LA PRESENTACIÓN

### Navegación
- **→ / Espacio / PageDown**: Siguiente diapositiva
- **← / PageUp**: Diapositiva anterior
- **Home**: Primera diapositiva
- **End**: Última diapositiva
- **1-9**: Ir a diapositiva específica

### Funciones Especiales
- **M**: Abrir/cerrar menú lateral
- **F**: Pantalla completa
- **T**: Iniciar/pausar cronómetro
- **Esc**: Salir de pantalla completa o cerrar menú

### Gestos Táctiles (móvil/tablet)
- **Deslizar izquierda**: Siguiente
- **Deslizar derecha**: Anterior

---

# 🟠 EXPOSITOR 1: GUÍA DETALLADA

## 📌 DIAPOSITIVA 1: INTRODUCCIÓN
**⏱️ Tiempo: 1-2 minutos**

### Objetivos
- Captar la atención del público
- Presentarse brevemente
- Establecer el tema de la exposición

### Puntos a mencionar
1. **Saludo inicial**
   - "Buenos días/tardes, bienvenidos a nuestra presentación sobre n8n"

2. **Presentación del equipo**
   - Nombre de ambos expositores
   - Materia: Desarrollo Basado en Plataformas

3. **Contexto del tema**
   - "Hoy hablaremos sobre automatización de flujos de trabajo"
   - "Una herramienta que está revolucionando cómo las empresas automatizan procesos"

### Script sugerido
> "Buenos días a todos. Mi nombre es [Nombre] y junto con [Nombre del compañero] vamos a presentarles n8n, una plataforma de automatización que permite crear flujos de trabajo de manera visual sin necesidad de ser un experto programador. Comencemos..."

### Notas técnicas
- Los iconos flotantes tienen animación automática
- Puedes pausar en el título para dar impacto
- El indicador "Presiona →" guía a la audiencia

---

## 📌 DIAPOSITIVA 2: ¿QUÉ ES N8N?
**⏱️ Tiempo: 3-4 minutos**

### Objetivos
- Definir claramente qué es n8n
- Mostrar su historia y crecimiento
- Explicar el modelo de licenciamiento

### Puntos clave a explicar

#### 1. Timeline histórico (parte superior)
- **2019**: Jan Oberhauser crea n8n como proyecto personal
- **2020**: Se lanza como open source al público
- **2024**: Supera las 50,000 estrellas en GitHub

#### 2. Definición (caja izquierda)
> "n8n es una plataforma de automatización open-source y fair-code que permite crear flujos de trabajo conectando diferentes aplicaciones sin necesidad de programar"

**Enfatizar:**
- Es **open source**: código disponible públicamente
- Es **fair-code**: modelo de licencia justo
- Es **self-hosted**: puedes instalarlo en tu propio servidor

#### 3. Pronunciación
- Se pronuncia "nodemation" (node + automation)
- Escrito como n-eight-n (n8n)

#### 4. Características principales (tarjetas)
| Característica | Explicación |
|----------------|-------------|
| Open Source | Código abierto en GitHub, cualquiera puede contribuir |
| Self-hosted | Instalable en tu servidor, control total de datos |
| Visual | Interfaz drag-and-drop, no requiere programar |
| Extensible | Más de 400 nodos/integraciones disponibles |

#### 5. Flujo visual de ejemplo
- **Trigger**: Evento que inicia el flujo
- **Procesar**: Transformar o validar datos
- **Enviar**: Acción final (email, notificación, etc.)

#### 6. Licencia Fair-Code
- Gratis para uso personal
- Sin límites de ejecuciones
- Self-hosting gratuito
- Licencia comercial para empresas

#### 7. Estadísticas
- +400 nodos disponibles
- +50K estrellas en GitHub

### Tips para el expositor
- Pasar el mouse sobre las tarjetas de características muestra tooltips
- El flujo visual tiene animación de pulso
- Las estadísticas se animan al entrar a la diapositiva

### Script sugerido
> "n8n, pronunciado 'nodemation', es una plataforma de automatización que nació en 2019. Lo que la hace especial es que es completamente open source y puedes instalarla en tu propio servidor. Esto significa que tus datos nunca salen de tu control. Tiene más de 400 integraciones listas para usar y una comunidad de más de 50 mil desarrolladores en GitHub."

---

## 📌 DIAPOSITIVA 3: CONCEPTOS CLAVE
**⏱️ Tiempo: 3 minutos**

### Objetivos
- Establecer vocabulario técnico básico
- Explicar los componentes fundamentales de n8n
- Mostrar ejemplos de expresiones

### Conceptos a explicar (4 tarjetas)

| Concepto | Definición | Ejemplo |
|----------|-----------|---------|
| **Workflow** | Automatización completa que combina múltiples nodos | "Cuando llega un email, guardarlo en Drive y notificar por Slack" |
| **Nodo** | Bloque individual que realiza una acción específica | "Nodo de Gmail, nodo de Google Drive, nodo de Slack" |
| **Trigger** | Evento que inicia la ejecución del workflow | "Un webhook, un horario programado, un nuevo email" |
| **Conexión** | Enlace que transfiere datos entre nodos | "La línea que conecta el nodo Gmail con el nodo Drive" |

### Expresiones en n8n (explicar cada una)

```javascript
{{ $json.email }}           // Accede al campo 'email' del item actual
{{ $node["HTTP"].json.id }} // Accede a datos de un nodo específico
{{ DateTime.now() }}        // Obtiene la fecha y hora actual
{{ $items.length }}         // Cuenta cuántos items hay
```

### Tips para el expositor
- Las tarjetas son clicables y tienen efectos hover
- Los código se pueden copiar haciendo clic
- Relaciona cada concepto con ejemplos cotidianos

### Script sugerido
> "En n8n trabajamos con cuatro conceptos básicos. Un Workflow es la automatización completa, compuesta por Nodos que son las acciones individuales. Cada workflow inicia con un Trigger, que puede ser un horario, un webhook o un evento externo. Los nodos se comunican entre sí mediante Conexiones que transfieren datos. Además, n8n tiene un sistema de expresiones muy potente que permite manipular datos de forma flexible."

---

## 📌 DIAPOSITIVA 4: ARQUITECTURA TÉCNICA
**⏱️ Tiempo: 2-3 minutos**

### Objetivos
- Mostrar la arquitectura de la plataforma
- Explicar las opciones de almacenamiento
- Describir los modos de ejecución

### Stack tecnológico

#### Frontend
| Tecnología | Propósito |
|------------|-----------|
| Vue.js 3 | Framework reactivo para la UI |
| TypeScript | Tipado estático para mejor mantenimiento |
| Pinia | Estado global de la aplicación |

#### Backend
| Tecnología | Propósito |
|------------|-----------|
| Node.js | Runtime de JavaScript |
| Express | Servidor HTTP |
| TypeORM | ORM para base de datos |

### Opciones de almacenamiento

| Base de Datos | Uso | Recomendación |
|---------------|-----|---------------|
| SQLite | Por defecto | Desarrollo y pruebas |
| PostgreSQL | Producción | **Recomendado** para empresas |
| MySQL | Alternativa | Compatible para ambientes existentes |

### Modos de ejecución

| Modo | Descripción | Caso de uso |
|------|-------------|-------------|
| Manual | Se ejecuta con clic | Testing y desarrollo |
| Webhook | Se ejecuta por evento externo | APIs, formularios |
| Schedule | Se ejecuta en horarios definidos | Tareas programadas (cron) |

### Tips para el expositor
- Las capas de arquitectura tienen animación al entrar
- La flecha entre capas es animada
- Menciona que la arquitectura permite escalabilidad

### Script sugerido
> "n8n tiene una arquitectura moderna basada en Vue.js para el frontend y Node.js para el backend. Esto hace que sea muy ligero y fácil de instalar. Para almacenamiento, viene con SQLite por defecto, pero en producción se recomienda PostgreSQL. Los workflows pueden ejecutarse de tres formas: manualmente para pruebas, mediante webhooks para integraciones, o programados con cron para tareas recurrentes."

---

## 📌 DIAPOSITIVA 5: NODOS E INTEGRACIONES
**⏱️ Tiempo: 2-3 minutos**

### Objetivos
- Clasificar los tipos de nodos
- Mostrar las integraciones populares
- Destacar la extensibilidad

### Clasificación de nodos

#### 🔴 Triggers (Disparadores)
| Nodo | Función |
|------|---------|
| Webhook | Recibe peticiones HTTP |
| Schedule (Cron) | Ejecuta en horarios definidos |
| Email IMAP | Detecta nuevos emails |
| GitHub Trigger | Eventos de repositorios |

#### 🟢 Acciones
| Nodo | Función |
|------|---------|
| HTTP Request | Llamadas a APIs |
| Function (JS) | Código JavaScript personalizado |
| PostgreSQL | Consultas a base de datos |
| Slack | Envío de mensajes |

#### 🟡 Lógica
| Nodo | Función |
|------|---------|
| IF / Switch | Condicionales |
| Merge | Combinar datos de múltiples fuentes |
| Loop Over Items | Iterar sobre arrays |
| Error Trigger | Manejo de errores |

### Integraciones populares destacadas
- Google Sheets, Slack, Discord, Telegram
- GitHub, PostgreSQL, AWS S3, OpenAI

### Tips para el expositor
- Las categorías tienen colores distintivos
- La barra de integraciones es scrolleable
- Menciona que cualquiera puede crear nodos personalizados

### Script sugerido
> "n8n organiza sus más de 400 nodos en tres categorías principales. Los Triggers inician los flujos - pueden ser webhooks, horarios o eventos de servicios. Las Acciones son las operaciones que realizamos - llamadas HTTP, operaciones en base de datos, envío de mensajes. Y los nodos de Lógica nos permiten crear flujos inteligentes con condicionales, bucles y manejo de errores. Entre las integraciones más populares tenemos Google Sheets, Slack, GitHub, y recientemente OpenAI para IA."

### 🔄 TRANSICIÓN AL EXPOSITOR 2
> "Ahora mi compañero/a continuará explicando cómo n8n se compara con otras herramientas y casos de uso reales..."

---

# 🟢 EXPOSITOR 2: GUÍA DETALLADA

## 📌 DIAPOSITIVA 6: COMPARATIVA CON ALTERNATIVAS
**⏱️ Tiempo: 3-4 minutos**

### Objetivos
- Comparar n8n con competidores
- Destacar ventajas competitivas
- Ayudar a elegir la herramienta correcta

### Banner de cambio de expositor
- La diapositiva muestra un banner animado indicando el cambio

### Tabla comparativa

| Herramienta | Código | Precio | Dificultad | Mejor para |
|-------------|--------|--------|------------|------------|
| **n8n** | ✅ Open Source | Self-host gratis | Fácil | Desarrolladores, Empresas |
| Zapier | ❌ Cerrado | $20+/mes | Fácil | No-técnicos, PyMEs |
| Make | ❌ Cerrado | $9+/mes | Media | Flujos complejos |
| Airflow | ✅ Open Source | Gratis | Difícil | Data Engineering |
| Power Automate | ❌ Cerrado | $15+/mes | Media | Ecosistema Microsoft |

### Puntos clave de cada herramienta

#### n8n (DESTACAR)
- ✅ Código abierto y auditable
- ✅ Sin límite de ejecuciones
- ✅ Control total de datos (self-hosted)
- ✅ Extensible con JavaScript

#### Zapier
- Muy fácil de usar
- Caro para alto volumen
- Ideal para usuarios no técnicos

#### Make (antes Integromat)
- Buen balance precio/funcionalidad
- Visual pero complejo
- Bueno para flujos grandes

#### Airflow
- Muy potente para datos
- Requiere conocimiento técnico alto
- Python-based

#### Power Automate
- Integración nativa con Microsoft
- Precio incluido en Microsoft 365
- Limitado fuera del ecosistema

### Consejo de decisión (tip amarillo)
> "Elige n8n si necesitas control total de tus datos, personalización avanzada con código, o quieres evitar costos por ejecución."

### Script sugerido
> "¿Cómo se compara n8n con otras herramientas? Aquí tenemos las principales opciones del mercado. Zapier es muy conocido pero es caro y cerrado. Make ofrece buen balance pero sigue siendo propietario. Airflow es open source pero requiere conocimientos avanzados. Power Automate funciona bien solo en el ecosistema Microsoft. n8n destaca porque combina lo mejor: es open source, fácil de usar, y completamente gratuito si lo instalas tú mismo."

---

## 📌 DIAPOSITIVA 7: CASOS DE USO REALES
**⏱️ Tiempo: 3-4 minutos**

### Objetivos
- Mostrar aplicaciones prácticas
- Conectar con problemas reales
- Inspirar ideas de automatización

### 6 Casos de uso explicados

#### 1. 📧 Marketing Automation
**Descripción:** Sincronizar leads entre CRM, email y redes sociales
**Ejemplo concreto:**
- Cuando alguien llena un formulario → Agregar a HubSpot → Enviar email de bienvenida → Notificar al equipo de ventas
- **Ahorro:** ~15 horas por semana

#### 2. 📊 Monitoreo de Sistemas
**Descripción:** Alertas automáticas cuando hay errores
**Ejemplo concreto:**
- Monitorear endpoint cada 5 min → Si falla → Enviar alerta a Slack → Crear ticket en Jira
- **Beneficio:** Respuesta inmediata a incidentes

#### 3. 👥 Sincronización CRM
**Descripción:** Conectar diferentes sistemas de gestión
**Ejemplo concreto:**
- Nuevo cliente en Salesforce → Actualizar HubSpot → Crear usuario en sistema interno
- **Beneficio:** Datos siempre actualizados

#### 4. 🤖 Integración con IA
**Descripción:** Procesar datos con inteligencia artificial
**Ejemplo concreto:**
- Recibir email → Clasificar con GPT-4 → Si es urgente → Responder automáticamente
- **Beneficio:** Automatización inteligente

#### 5. 📄 Generación de Reportes
**Descripción:** Crear reportes automáticos desde múltiples fuentes
**Ejemplo concreto:**
- Cada lunes a las 8am → Extraer datos de ventas → Generar PDF → Enviar por email
- **Beneficio:** Reportes diarios sin esfuerzo

#### 6. 🚀 DevOps Pipeline
**Descripción:** Automatizar despliegues y notificaciones
**Ejemplo concreto:**
- Push a GitHub → Ejecutar tests → Si pasa → Deploy a producción → Notificar en Discord
- **Beneficio:** CI/CD automatizado

### Tips para el expositor
- Las tarjetas tienen efectos hover
- Cada caso muestra un badge de ahorro/beneficio
- Relaciona con experiencias del público si es posible

### Script sugerido
> "Veamos casos de uso reales. Marketing Automation: imaginen sincronizar leads automáticamente entre su CRM y campañas de email, ahorrando 15 horas semanales. Para DevOps, pueden crear pipelines que hacen deploy automático cuando pasan los tests. Y lo más interesante: integración con IA - pueden clasificar emails con GPT-4 y responder automáticamente los urgentes. Las posibilidades son infinitas."

---

## 📌 DIAPOSITIVA 8: DEMO PRÁCTICA
**⏱️ Tiempo: 4-5 minutos**

### Objetivos
- Mostrar cómo instalar n8n
- Demostrar un workflow en vivo
- Hacer la experiencia interactiva

### Sección de Instalación (izquierda)

#### Comandos de instalación
```bash
# Con Docker (recomendado)
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  n8nio/n8n

# Con npm
npm install n8n -g
n8n start
```

**Explicar:**
- Docker es el método recomendado
- Puerto 5678 es el predeterminado
- Acceso en `http://localhost:5678`

### Demo interactivo (derecha)

#### Workflow de ejemplo
1. **Webhook** → Recibe datos de un formulario
2. **Validar** → Verifica que los datos sean correctos (IF)
3. **Guardar** → Almacena en PostgreSQL
4. **Notificar** → Envía mensaje a Slack

#### Botones interactivos
- **Ejecutar Demo**: Simula la ejecución paso a paso
- **Reset**: Reinicia la demostración

### Cómo usar el demo interactivo
1. Presionar "Ejecutar Demo"
2. Los nodos se iluminan secuencialmente
3. El log muestra mensajes de cada paso
4. Al finalizar, aparece mensaje de éxito

### Tips para el expositor
- **¡IMPORTANTE!** Practica el demo antes de la presentación
- El botón copiar en la terminal funciona
- Los links a n8n.io y Docs son funcionales
- Puedes pausar entre pasos para explicar

### Script sugerido
> "Veamos n8n en acción. La instalación es muy sencilla: con Docker es un solo comando. Vamos a simular un flujo típico: un webhook recibe datos de un formulario, los validamos, guardamos en base de datos, y notificamos por Slack. [Presionar Ejecutar Demo] Vean cómo cada nodo se ejecuta en secuencia... Y así de simple es crear automatizaciones con n8n."

---

## 📌 DIAPOSITIVA 9: CONCLUSIONES
**⏱️ Tiempo: 2-3 minutos**

### Objetivos
- Resumir los puntos principales
- Proporcionar recursos adicionales
- Cerrar la presentación

### 4 Puntos clave a enfatizar

| # | Punto | Mensaje clave |
|---|-------|---------------|
| 1 | Open Source & Self-Hosted | "Tus datos, tu control, gratis para siempre" |
| 2 | Visual + Código | "Lo mejor de ambos mundos" |
| 3 | +400 Integraciones | "Conecta cualquier servicio" |
| 4 | Comunidad Activa | "Nunca estás solo" |

### Recursos para compartir

| Recurso | URL | Descripción |
|---------|-----|-------------|
| Web oficial | n8n.io | Información general y registro |
| Documentación | docs.n8n.io | Guías y tutoriales |
| GitHub | github.com/n8n-io/n8n | Código fuente y contribuciones |
| Comunidad | community.n8n.io | Foro de discusión |

### Cierre

> "¡Gracias por su atención! ¿Preguntas?"

### Tips para el expositor
- Los puntos clave tienen animación secuencial
- Los links de recursos son funcionales
- Prepara respuestas para preguntas comunes:
  - "¿Es realmente gratis?" → Sí, self-hosted es gratis
  - "¿Se necesita programar?" → No, es visual, pero puedes agregar código
  - "¿Es seguro?" → Tú controlas los datos

---

## 🎓 PREGUNTAS FRECUENTES (FAQ)

### Técnicas
1. **¿n8n puede manejar muchos datos?**
   - Sí, pero depende de los recursos del servidor

2. **¿Funciona con cualquier API?**
   - Sí, tiene nodo HTTP Request para cualquier API REST

3. **¿Se puede usar en producción?**
   - Absolutamente, muchas empresas lo usan

### De negocio
4. **¿Cuánto cuesta n8n Cloud?**
   - Desde $20/mes, pero self-hosted es gratis

5. **¿Hay soporte?**
   - Comunidad gratuita, soporte enterprise de pago

---

## ⚡ CHECKLIST ANTES DE PRESENTAR

### Expositor 1
- [ ] Revisar pronunciación de n8n ("nodemation")
- [ ] Conocer las 4 características principales
- [ ] Entender la arquitectura frontend/backend
- [ ] Saber explicar los tipos de nodos

### Expositor 2
- [ ] Conocer las diferencias con Zapier y Make
- [ ] Tener ejemplos de casos de uso
- [ ] **Practicar el demo interactivo varias veces**
- [ ] Tener respuestas para preguntas comunes

### Técnico
- [ ] Probar la presentación en el navegador
- [ ] Verificar conexión a internet (para links)
- [ ] Tener backup offline si es necesario
- [ ] Probar pantalla completa (F)
- [ ] Verificar el cronómetro (T)

---

## 📱 NOTAS FINALES

- La presentación funciona en móviles (swipe para navegar)
- Se puede compartir el link de GitHub Pages
- El código fuente está disponible para referencia
- Cualquier duda, consultar la documentación oficial de n8n

---

**¡Éxito en la presentación! 🚀**
