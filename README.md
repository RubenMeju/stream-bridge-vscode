# 🚀 Stream Bridge (VS Code)

**Stream Bridge** es una extensión para Visual Studio Code que envía datos del entorno de desarrollo en tiempo real a un servidor externo.

Forma parte del ecosistema Stream junto con:

- 🖥️ **Servidor backend:** https://github.com/RubenMeju/stream-server
- 💬 **Extensión de chat:** https://github.com/RubenMeju/stream-chat-vscode

---

## 🎯 ¿Para qué sirve?

Stream Bridge permite:

- Enviar información del proyecto activo
- Detectar archivo abierto
- Detectar lenguaje de programación
- Línea actual del cursor
- Número de líneas del archivo activo
- Número total de archivos del workspace
- Número total de líneas del proyecto
- Actualización automática en tiempo real

Está diseñado para integraciones como:

- Overlays de streaming
- Paneles en tiempo real
- Automatizaciones
- Sistemas de visualización de código

---

## ⚙️ Configuración

La URL del servidor es configurable.

Después de instalar la extensión:

Ir a:

**Configuración → Extensiones → Stream Bridge**

O en `settings.json`:

```json
"streamBridge.serverUrl": "https://tu-servidor.com/vscode"
```
