# 🥊 Boxing App - Sistema de Emparejamiento de Boxeadores

Aplicación web moderna para la gestión y emparejamiento inteligente de boxeadores en eventos deportivos.

## 📋 Descripción

Sistema diseñado para facilitar la organización de combates de boxeo mediante un algoritmo de emparejamiento que considera múltiples criterios técnicos y de seguridad:

- **Mismo género**: Empareja solo boxeadores del mismo género
- **Peso similar**: Diferencia máxima de ±5kg entre competidores
- **Nivel compatible**: Respeta niveles de entrenamiento (permite Debutante vs Principiante)
- **Clubes diferentes**: Evita enfrentamientos entre compañeros de club
- **Priorización inteligente**: Optimiza emparejamientos por nivel y peso

## ✨ Características

- 🎯 **Registro de Boxeadores**: Formulario intuitivo con validación en tiempo real
- 🤝 **Emparejamiento Automático**: Algoritmo que cumple normativas de seguridad deportiva
- 📊 **Visualización de Combates**: Tarjetas estilo profesional con esquinas azul/roja
- ✅ **Sistema de Autorización**: Control de combates aprobados para el evento
- 📄 **Generación de PDF**: Cartelera oficial exportable con combates autorizados
- 💾 **Persistencia Local**: Datos guardados automáticamente en el navegador
- 📱 **Diseño Responsive**: Interfaz adaptable a cualquier dispositivo

## 🛠️ Tecnologías

- **[Vue 3](https://vuejs.org/)** - Framework progresivo con Composition API
- **[Vite](https://vitejs.dev/)** - Build tool ultrarrápido
- **[Pinia](https://pinia.vuejs.org/)** - Store de estado oficial para Vue
- **[Vue Router](https://router.vuejs.org/)** - Enrutamiento SPA
- **[TypeScript](https://www.typescriptlang.org/)** - Tipado estático
- **[jsPDF](https://github.com/parallax/jsPDF)** - Generación de documentos PDF
- **[Vitest](https://vitest.dev/)** - Framework de testing unitario
- **[Playwright](https://playwright.dev/)** - Testing end-to-end
- **[ESLint](https://eslint.org/)** - Linter de código

## 🚀 Instalación

```sh
# Clonar el repositorio
git clone https://github.com/tu-usuario/boxing-app.git

# Entrar al directorio
cd boxing-app

# Instalar dependencias
npm install
```

## 💻 Uso

### Desarrollo

```sh
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Producción

```sh
# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

### Testing

```sh
# Tests unitarios
npm run test:unit

# Tests E2E (requiere build previo)
npm run build
npm run test:e2e

# Tests E2E en modo debug
npm run test:e2e -- --debug
```

### Calidad de Código

```sh
# Ejecutar linter
npm run lint

# Type-checking
npm run type-check
```

## 📁 Estructura del Proyecto

```
boxing-app/
├── src/
│   ├── components/     # Componentes reutilizables
│   ├── views/          # Vistas principales (Home, Registro, Emparejamiento)
│   ├── stores/         # Estado global con Pinia
│   ├── router/         # Configuración de rutas
│   ├── utils/          # Utilidades (algoritmo de emparejamiento, PDF)
│   └── assets/         # Recursos estáticos
├── e2e/                # Tests end-to-end
└── public/             # Archivos públicos
```

## 🎯 Flujo de Trabajo

1. **Registro**: Agregar boxeadores con sus datos (nombre, peso, género, nivel, club)
2. **Emparejamiento**: El sistema calcula automáticamente los combates viables
3. **Autorización**: Revisar y autorizar los combates propuestos
4. **Exportación**: Generar PDF con la cartelera oficial

## 🌐 Navegación

- `/` - Página de inicio
- `/registro` - Formulario de registro de boxeadores
- `/emparejamiento` - Visualización y gestión de combates

## ⚙️ Configuración

### Requisitos del Sistema

- **Node.js**: v20.19.0+ o v22.12.0+
- Navegador moderno con soporte ES2020+

### IDE Recomendado

[Visual Studio Code](https://code.visualstudio.com/) con la extensión [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)

### Extensiones de Navegador

#### Chrome/Edge/Brave
- [Vue.js DevTools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)

#### Firefox
- [Vue.js DevTools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

## 📝 Licencia

Este proyecto es privado.

---

**Desarrollado con ❤️ para la comunidad del boxeo**
