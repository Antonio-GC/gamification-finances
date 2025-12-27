# Finances Gamification

Aplicación web de gestión financiera personal con gamificación, construida con React, TypeScript y Clean Architecture.

## 📋 Descripción

Sistema de gestión de finanzas personales que permite a los usuarios:

- Crear y gestionar presupuestos mensuales
- Registrar ingresos y gastos
- Visualizar estadísticas y gráficos
- Ganar logros y experiencia por buenas prácticas financieras
- Establecer metas de ahorro

## 🏗️ Arquitectura

Este proyecto implementa **Clean Architecture** adaptada a Frontend, organizando el código en capas:

```
src/
├── domain/              # Lógica de negocio pura
│   ├── entities/        # Entidades del dominio
│   ├── repositories/    # Interfaces (contratos)
│   ├── use-cases/       # Casos de uso
│   └── services/        # Servicios de dominio
├── infrastructure/       # Implementaciones técnicas
│   ├── api/            # Adaptadores de API
│   ├── repositories/   # Implementaciones de repositorios
│   └── factories/      # Factories para DI
├── application/         # Orquestación y estado
│   └── hooks/         # Hooks que usan casos de uso
├── presentation/       # Capa de UI
│   ├── components/    # Componentes UI reutilizables
│   ├── pages/         # Páginas/Views
│   ├── layouts/       # Layouts
│   └── routes/        # Configuración de rutas
└── shared/            # Código compartido
    ├── types/         # Tipos compartidos
    ├── utils/         # Utilidades
    └── constants/     # Constantes
```

### Flujo de Dependencias

```
Presentation → Application → Domain ← Infrastructure
```

Las dependencias fluyen hacia adentro, manteniendo la lógica de negocio independiente de frameworks y tecnologías.

## 🚀 Tecnologías

- **React 18** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **React Router** - Enrutamiento
- **Tailwind CSS** - Estilos
- **Radix UI** - Componentes accesibles
- **Zustand** - Estado global
- **Recharts** - Gráficos

## 📦 Instalación

```bash
# Instalar dependencias
yarn install

# Iniciar servidor de desarrollo
yarn dev

# Build para producción
yarn build

# Preview de producción
yarn preview
```

## 🧪 Testing

### Credenciales de Prueba

- **Email**: `test@example.com`
- **Password**: `password123`

> Nota: Cualquier combinación de usuario y contraseña funciona para testing

## ✅ Features Implementadas

- [x] Sistema de autenticación (Login)
- [x] Gestión de presupuestos (CRUD completo)
- [x] Gestión de ingresos (CRUD completo)
- [x] Gestión de gastos (CRUD completo)
- [x] Perfil de usuario
- [x] Clean Architecture implementada
- [x] Sistema de notificaciones (Toast/Snackbar)
- [x] Tema claro/oscuro

## 📝 Tareas Pendientes

### 🔴 Backend (API)

#### Dashboard

- [ ] **API para Dashboard**
  - [ ] Endpoint: `GET /api/dashboard/summary`
  - [ ] Retornar resumen financiero del usuario:
    - Total de ingresos del mes actual
    - Total de gastos del mes actual
    - Ahorro neto del mes
    - Presupuesto actual
    - Progreso de metas
    - Logros recientes
    - Estadísticas de racha

#### Gráficas y Estadísticas

- [ ] **API para Gráficas**
  - [ ] Endpoint: `GET /api/dashboard/charts/income-expense`
    - Parámetros: `period` (quincena/mes/año), `startDate`, `endDate`
    - Retornar datos agregados por período
  - [ ] Endpoint: `GET /api/dashboard/charts/categories`
    - Distribución de gastos por categoría
  - [ ] Endpoint: `GET /api/dashboard/charts/trends`
    - Tendencias de ingresos y gastos a lo largo del tiempo
  - [ ] Endpoint: `GET /api/dashboard/charts/savings-progress`
    - Progreso de ahorros por período

#### Plantillas y Favoritos

- [ ] **API para Plantillas de Gastos/Ingresos**
  - [ ] Endpoint: `POST /api/templates/expense`
  - [ ] Endpoint: `POST /api/templates/income`
  - [ ] Endpoint: `GET /api/templates/expense`
  - [ ] Endpoint: `GET /api/templates/income`
  - [ ] Endpoint: `PUT /api/templates/:id`
  - [ ] Endpoint: `DELETE /api/templates/:id`
  - [ ] Permitir guardar gastos/ingresos frecuentes como plantillas

### 🟢 Frontend

#### Dashboard

- [ ] **Implementación del API en Dashboard**
  - [ ] Crear servicio `dashboard.service.ts` en `infrastructure/api/`
  - [ ] Crear repositorio `IDashboardRepository` en `domain/repositories/`
  - [ ] Crear casos de uso en `domain/use-cases/dashboard/`:
    - [ ] `GetDashboardSummaryUseCase`
    - [ ] `GetDashboardChartsUseCase`
  - [ ] Crear hook `useDashboard` en `application/hooks/`
  - [ ] Integrar datos reales en `presentation/pages/main/dashboard/index.tsx`
  - [ ] Reemplazar datos mock por datos reales de la API

#### Gráficas y Visualizaciones

- [ ] **Features para Gráficos de Gastos e Ingresos**
  - [ ] Componente de gráfico de barras (ingresos vs gastos)
    - [ ] Filtro por quincena
    - [ ] Filtro por mes
    - [ ] Filtro por año
    - [ ] Comparación entre períodos
  - [ ] Componente de gráfico de líneas (tendencias)
    - [ ] Evolución de ingresos en el tiempo
    - [ ] Evolución de gastos en el tiempo
    - [ ] Proyección de ahorros
  - [ ] Componente de gráfico circular (categorías)
    - [ ] Distribución de gastos por categoría
    - [ ] Distribución de ingresos por tipo
  - [ ] Componente de gráfico de área (ahorros)
    - [ ] Progreso de ahorros acumulados
    - [ ] Meta vs Real
  - [ ] Integrar con Recharts
  - [ ] Agregar tooltips informativos
  - [ ] Agregar exportación de gráficos (PNG/PDF)

#### Perfil de Usuario

- [ ] **Mejorar UI para Configuración del Perfil**
  - [ ] Rediseñar página de perfil con mejor UX
  - [ ] Agregar sección de configuración de notificaciones
  - [ ] Agregar configuración de preferencias de visualización
  - [ ] Agregar configuración de moneda y formato de fecha
  - [ ] Agregar sección de privacidad y seguridad
  - [ ] Agregar opción de exportar datos
  - [ ] Agregar opción de eliminar cuenta
  - [ ] Mejorar formulario de edición de perfil
  - [ ] Agregar validaciones en tiempo real
  - [ ] Agregar preview de avatar

#### Funcionalidades de Presupuesto

- [ ] **Feature de Clonar Income/Expense**
  - [ ] Botón "Clonar" en cada item de ingreso
  - [ ] Botón "Clonar" en cada item de gasto
  - [ ] Modal de confirmación al clonar
  - [ ] Opción de clonar con fecha actual o mantener fecha original
  - [ ] Opción de clonar múltiples items a la vez
  - [ ] Implementar en `presentation/pages/main/budget/income/index.tsx`
  - [ ] Implementar en `presentation/pages/main/budget/expense/index.tsx`

- [ ] **Feature de Plantillas (Guardar Gastos/Ingresos Frecuentes)**
  - [ ] Botón "Guardar como plantilla" en formulario de ingreso
  - [ ] Botón "Guardar como plantilla" en formulario de gasto
  - [ ] Página de gestión de plantillas (`/templates`)
  - [ ] Lista de plantillas guardadas
  - [ ] Opción de crear ingreso/gasto desde plantilla
  - [ ] Opción de editar/eliminar plantillas
  - [ ] Categorización de plantillas
  - [ ] Búsqueda y filtrado de plantillas
  - [ ] Crear casos de uso:
    - [ ] `CreateExpenseTemplateUseCase`
    - [ ] `CreateIncomeTemplateUseCase`
    - [ ] `GetTemplatesUseCase`
    - [ ] `DeleteTemplateUseCase`
  - [ ] Crear componentes:
    - [ ] `TemplateSelector` (selector de plantillas)
    - [ ] `TemplateManager` (gestor de plantillas)
    - [ ] `TemplateForm` (formulario de plantilla)

#### Mejoras Generales

- [ ] **Registro de Usuario**
  - [ ] Página de registro
  - [ ] Validación de formulario
  - [ ] Integración con API de registro

- [ ] **Reportes**
  - [ ] Página de reportes financieros
  - [ ] Exportación de reportes (PDF/Excel)
  - [ ] Filtros avanzados
  - [ ] Comparación de períodos

- [ ] **Notificaciones**
  - [ ] Sistema de notificaciones push
  - [ ] Recordatorios de presupuesto
  - [ ] Alertas de metas alcanzadas

- [ ] **Testing**
  - [ ] Tests unitarios para casos de uso
  - [ ] Tests de integración para repositorios
  - [ ] Tests E2E para flujos principales

## 📁 Estructura del Proyecto

```
gamification-finances/
├── src/
│   ├── domain/              # Lógica de negocio
│   ├── infrastructure/      # Implementaciones técnicas
│   ├── application/         # Orquestación
│   ├── presentation/       # UI
│   ├── shared/            # Código compartido
│   ├── config/            # Configuración
│   └── context/           # Contextos React
├── public/                 # Archivos estáticos
└── package.json
```

## 🔧 Scripts Disponibles

```bash
yarn dev          # Inicia servidor de desarrollo
yarn build        # Construye para producción
yarn preview      # Preview de build de producción
yarn lint         # Ejecuta linter
```

## 🤝 Contribuir

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Convenciones de Commits

- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Cambios de formato (no afectan código)
- `refactor:` Refactorización de código
- `test:` Agregar o modificar tests
- `chore:` Cambios en build o herramientas

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver [LICENSE](LICENSE.md) para más detalles.

## 👥 Autores

- **Antonio GC** - Desarrollo inicial

## 🙏 Agradecimientos

- Clean Architecture por Robert C. Martin
- Comunidad de React y TypeScript

---

**Nota**: Este proyecto está en desarrollo activo. Las features marcadas como pendientes están en el roadmap.
