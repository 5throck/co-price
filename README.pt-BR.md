# 🚀 Simulação de Gestão de Preços AIG v4.0 (Edição Global)

Uma plataforma de simulação avançada de nível empresarial para startups de manufatura e planejamento financeiro estratégico. Agora expandida para suportar **mais de 20 regiões globais**, incluindo suporte completo **RTL (da direita para a esquerda)** para o Oriente Médio.

[![Auditoria Motor AIG v4.0](https://img.shields.io/badge/Motor_AIG-v4.0_Auditado-blue.svg)](#)
[![Suporte I18N](https://img.shields.io/badge/I18N-20+_Idiomas-emerald.svg)](#)
[![Licença: MIT](https://img.shields.io/badge/Licença-MIT-yellow.svg)](LICENSE)

## ✨ Principais Recursos Globais (AIG v4.0)

- **🌎 Framework L10N Universal**: Configuração independente de Região e Idioma. Suporta mais de 13 idiomas, incluindo português, inglês, coreano, árabe, alemão, francês e chinês.
- **📈 Sincronização Segunda 9h**: Sincronização de taxas de câmbio em tempo real com APIs externas, baseada na **segunda-feira às 09:00 AM (horário de Nova York - EST/EDT)** para consistência da simulação.
- **↔️ Layout nativo RTL**: Suporte completo de orientação da direita para a esquerda para os mercados de língua árabe com inversão inteligente dos eixos dos gráficos (eixo Y à direita).
- **📉 Economia Multirregional**: Parâmetros regionais pré-configurados para a Europa (VAT/IFRS), Oriente Médio (isento de impostos), EUA (FASB) e muito mais.
- **💎 Visualização BI Premium**: Painel de controle em Glassmorphism com gráficos de cascata avançados, árvores de direcionadores de valor (VDT) e demonstrações de resultados.

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 16 (App Router)
- **Linguagem**: TypeScript
- **Estilo**: Vanilla CSS + CSS Modules
- **Gestão de estado**: React Context (I18N), Persistência no armazenamento local
- **Simulação**: Motor matemático de alta precisão em `simulation.ts`
- **I18N**: Formatador dinâmico personalizado baseado em `Intl`

## 🚀 Início Rápido

```bash
# Instalar dependências
npm install

# Executar servidor de desenvolvimento
npm run dev
# Servidor acessível em: http://localhost:9981
```

## 📂 Governança do Projeto

Todas as decisões arquitetônicas e funções dos agentes são definidas em:
- `AGENTS.md`: Protocolos de colaboração multiagente (AIG v4.0).
- `ARCHITECTURE.md`: Padrões de design técnico.
- `PRD.md`: Requisitos do produto e lógica de cálculo.

---
© 2026 Plataforma AIG — Grupo de Inteligência Financeira Estratégica.
