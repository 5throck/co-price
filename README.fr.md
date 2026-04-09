# 🚀 Simulation de Gestion des Prix AIG v4.0 (Édition Mondiale)

Une plateforme de simulation de pointe, de classe entreprise, pour les startups industrielles et la planification financière stratégique. Désormais étendue pour soutenir **plus de 20 régions mondiales**, incluant un support complet **RTL (de droite à gauche)** pour le Moyen-Orient.

[![Audit Moteur AIG v4.0](https://img.shields.io/badge/Moteur_AIG-v4.0_Audité-blue.svg)](#)
[![Support I18N](https://img.shields.io/badge/I18N-20+_Locales-emerald.svg)](#)
[![Licence: MIT](https://img.shields.io/badge/Licence-MIT-yellow.svg)](LICENSE)

## ✨ Fonctionnalités Mondiales Clés (AIG v4.0)

- **🌎 Framework L10N Universel**: Configuration indépendante de la Région et de la Langue. Supporte plus de 13 langues, dont le français, l'anglais, le coréen, l'arabe, l'allemand, l'espagnol et le chinois.
- **📈 Sync le lundi à 9h**: Synchronisation des taux de change en temps réel avec des API externes, basée sur le **lundi à 09:00 AM (heure de New York - EST/EDT)** pour la cohérence de la simulation.
- **↔️ Mise en page native RTL**: Support complet de l'orientation de droite à gauche pour les marchés arabophones avec inversion intelligente des axes de graphiques (axe Y à droite).
- **📉 Économie Multirégionale**: Paramètres régionaux préconfigurés pour l'Europe (TVA/IFRS), le Moyen-Orient (sans taxes), les États-Unis (FASB), et plus encore.
- **💎 Visualisation BI Premium**: Tableau de bord en Glassmorphism avec graphiques en cascade avancés, arbres de leviers de valeur (VDT) et comptes de résultat.

## 🛠️ Stack Technique

- **Framework**: Next.js 16 (App Router)
- **Langage**: TypeScript
- **Styling**: Vanilla CSS + CSS Modules
- **Gestion d'état**: React Context (I18N), Persistance du stockage local
- **Simulation**: Moteur mathématique de haute précision dans `simulation.ts`
- **I18N**: Formateur dynamique personnalisé basé sur `Intl`

## 🚀 Démarrage Rapide

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
# Serveur accessible sur: http://localhost:9981
```

## 📂 Gouvernance du Projet

Toutes les décisions architecturales et les rôles des agents sont définis dans :
- `AGENTS.md`: Protocoles de collaboration multi-agents (AIG v4.0).
- `ARCHITECTURE.md`: Modèles de conception technique.
- `PRD.md`: Exigences produit et logique de calcul.

---
© 2026 Plateforme AIG — Groupe d'Intelligence Financière Stratégique.
