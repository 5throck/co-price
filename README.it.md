# 🚀 Simulazione Gestione Prezzi AIG v4.0 (Edizione Globale)

Una piattaforma di simulazione avanzata di livello enterprise per startup manifatturiere e pianificazione finanziaria strategica. Ora estesa per supportare **oltre 20 regioni globali**, incluso il supporto completo **RTL (da destra a sinistra)** per il Medio Oriente.

[![Audit Motore AIG v4.0](https://img.shields.io/badge/Motore_AIG-v4.0_Auditato-blue.svg)](#)
[![Supporto I18N](https://img.shields.io/badge/I18N-20+_Lingue-emerald.svg)](#)
[![Licenza: MIT](https://img.shields.io/badge/Licenza-MIT-yellow.svg)](LICENSE)

## ✨ Funzionalità Globali Chiave (AIG v4.0)

- **🌎 Framework L10N Universale**: Configurazione indipendente di Regione e Lingua. Supporta oltre 13 lingue, tra cui italiano, inglese, coreano, arabo, tedesco, francese e cinese.
- **📈 Sincronizzazione Lunedì 9:00**: Sincronizzazione dei tassi di cambio in tempo reale con API esterne, basata sul **lunedì alle 09:00 (ora di New York - EST/EDT)** per la coerenza della simulazione.
- **↔️ Layout nativo RTL**: Supporto completo per l'orientamento da destra a sinistra per i mercati di lingua araba con inversione intelligente degli assi dei grafici (asse Y a destra).
- **📉 Economia Multiregionale**: Parametri regionali preconfigurati per l'Europa (IVA/IFRS), Medio Oriente (esente da tasse), USA (FASB) e altro ancora.
- **💎 Visualizzazione BI Premium**: Dashboard in Glassmorphism con grafici a cascata avanzati, alberi dei driver di valore (VDT) e conti economici.

## 🛠️ Stack Tecnologico

- **Framework**: Next.js 16 (App Router)
- **Linguaggio**: TypeScript
- **Styling**: Vanilla CSS + CSS Modules
- **Gestione dello stato**: React Context (I18N), Persistenza nello storage locale
- **Simulazione**: Motore matematico ad alta precisione in `simulation.ts`
- **I18N**: Formattatore dinamico personalizzato basato su `Intl`

## 🚀 Guida Rapida

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev
# Server accessibile su: http://localhost:9981
```

## 📂 Governance del Progetto

Tutte le decisioni architettoniche e i ruoli degli agenti sono definiti in:
- `AGENTS.md`: Protocolli di collaborazione multi-agente (AIG v4.0).
- `ARCHITECTURE.md`: Modelli di progettazione tecnica.
- `PRD.md`: Requisiti del prodotto e logica di calcolo.

---
© 2026 Piattaforma AIG — Gruppo di Intelligenza Finanziaria Strategica.
