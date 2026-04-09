# 🚀 AIG Pricing Management Simulation v4.0 (Global Edition)

Eine fortschrittliche Simulationsplattform für Fertigungs-Startups und strategische Finanzplanung. Jetzt erweitert um Unterstützung für **über 20 globale Regionen**, einschließlich vollständiger **RTL-Unterstützung (Right-to-Left)** für den Nahen Osten.

[![AIG Engine v4.0 Audit](https://img.shields.io/badge/AIG_Engine-v4.0_geprüft-blue.svg)](#)
[![I18N Support](https://img.shields.io/badge/I18N-20+_Locales-emerald.svg)](#)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-yellow.svg)](LICENSE)

## ✨ Wichtigste globale Funktionen (AIG v4.0)

- **🌎 Universelles L10N-Framework**: Unabhängige Konfiguration von Region und Sprache. Unterstützt über 13 Sprachen, darunter Deutsch, Englisch, Koreanisch, Arabisch, Französisch, Spanisch, Chinesisch und Japanisch.
- **📈 Sync am Montag 9 Uhr**: Echtzeit-Wechselkurssynchronisation mit externen APIs, kalibriert auf **Montag 09:00 Uhr New Yorker Zeit (EST/EDT)** für Simulationskonsistenz.
- **↔️ Natives RTL-Layout**: Vollständige Unterstützung der Ausrichtung von rechts nach links für arabischsprachige Märkte mit intelligenter Umkehrung der Diagrammachsen (Y-Achse rechts).
- **📉 Multiregionale Ökonomie**: Vorkonfigurierte regionale Parameter für Europa (MwSt./IFRS), den Nahen Osten (steuerfrei), USA (FASB) und mehr.
- **💎 Premium-BI-Visualisierung**: Glassmorphism-Dashboard mit fortschrittlichen Waterfall-Charts, Value Driver Trees (VDT) und Gewinn- und Verlustrechnungen.

## 🛠️ Technologie-Stack

- **Framework**: Next.js 16 (App Router)
- **Sprache**: TypeScript
- **Styling**: Vanilla CSS + CSS Modules
- **Zustandsverwaltung**: React Context (I18N), lokale Speicherpersistenz
- **Simulation**: Hochpräzisions-Mathe-Engine in `simulation.ts`
- **I18N**: Benutzerdefinierter dynamischer Formatter auf `Intl`-Basis

## 🚀 Schnellstart

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev
# Server erreichbar unter: http://localhost:9981
```

## 📂 Projekt-Governance

Alle Architekturbeschlüsse und Agentenrollen sind definiert in:
- `AGENTS.md`: Multi-Agent-Kollaborationsprotokolle (AIG v4.0).
- `ARCHITECTURE.md`: Technische Designmuster.
- `PRD.md`: Produktanforderungen und Berechnungslogik.

---
© 2026 AIG Platform — Strategic Financial Intelligence Group.
