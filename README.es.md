# 🚀 Simulación de Gestión de Precios AIG v4.0 (Edición Global)

Una plataforma de simulación avanzada de grado empresarial para startups de manufactura y planificación financiera estratégica. Ahora extendida para soportar **más de 20 regiones globales**, incluyendo soporte completo **RTL (de derecha a izquierda)** para el Medio Oriente.

[![Auditoría Motor AIG v4.0](https://img.shields.io/badge/Motor_AIG-v4.0_Auditado-blue.svg)](#)
[![Soporte I18N](https://img.shields.io/badge/I18N-20+_Idiomas-emerald.svg)](#)
[![Licencia: MIT](https://img.shields.io/badge/Licencia-MIT-yellow.svg)](LICENSE)

## ✨ Características Globales Clave (AIG v4.0)

- **🌎 Framework L10N Universal**: Configuración independiente de Región e Idioma. Soporta más de 13 idiomas, incluyendo español, inglés, coreano, árabe, alemán, francés y chino.
- **📈 Sincronización Lunes 9AM**: Sincronización de tipos de cambio en tiempo real con APIs externas, basada en el **lunes a las 09:00 AM (hora de Nueva York - EST/EDT)** para la consistencia de la simulación.
- **↔️ Diseño nativo RTL**: Soporte completo de orientación de derecha a izquierda para los mercados de habla árabe con inversión inteligente de los ejes de los gráficos (eje Y a la derecha).
- **📉 Economía Multirregional**: Parámetros regionales preconfigurados para Europa (IVA/IFRS), Medio Oriente (sin impuestos), EE. UU. (FASB) y más.
- **💎 Visualización BI Premium**: Panel de control en Glassmorphism con gráficos de cascada avanzados, árboles de factores de valor (VDT) y estados de resultados.

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 16 (App Router)
- **Lenguaje**: TypeScript
- **Estilo**: Vanilla CSS + CSS Modules
- **Gestión de estado**: React Context (I18N), Persistencia en almacenamiento local
- **Simulación**: Motor matemático de alta precisión en `simulation.ts`
- **I18N**: Formateador dinámico personalizado basado en `Intl`

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev
# Servidor accesible en: http://localhost:9981
```

## 📂 Gobernanza del Proyecto

Todas las decisiones arquitectónicas y roles de agentes se definen en:
- `AGENTS.md`: Protocolos de colaboración multi-agente (AIG v4.0).
- `ARCHITECTURE.md`: Patrones de diseño técnico.
- `PRD.md`: Requisitos del producto y lógica de cálculo.

---
© 2026 Plataforma AIG — Grupo de Inteligencia Financiera Estratégica.
