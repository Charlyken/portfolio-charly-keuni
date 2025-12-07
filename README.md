<div align="center">

# ✨ Portfolio Charly Keuni

<p>
  <strong>Une vitrine professionnelle construite avec React, TypeScript et Tailwind CSS.</strong>
</p>

<p>
  <a href="https://github.com/charlyken/portfolio/actions">
    <img src="https://img.shields.io/badge/build-passing-brightgreen?style=flat-square" alt="Build Status" />
  </a>
  <img src="https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react" alt="React Version" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-v4-38B2AC?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-Bundler-646CFF?style=flat-square&logo=vite" alt="Vite" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License" />
  </a>
</p>

<h4>
  <a href="#-à-propos">À propos</a> •
  <a href="#-démonstration">Démonstration</a> •
  <a href="#-fonctionnalités">Fonctionnalités</a> •
  <a href="#-stack-technique">Stack Technique</a> •
  <a href="#-installation-quick-start">Installation</a> •
  <a href="#-architecture--conception">Architecture</a>
</h4>

</div>

---

## 📖 À propos

Ce projet n'est pas seulement un portfolio visuel ; c'est une démonstration d'une approche **"Staff Engineer"** appliquée au Frontend. Conçu pour présenter mon parcours et mes compétences, il rejette le *"Vibe Coding"* au profit d'une structure rigoureuse, modulaire et typée.

L'objectif technique était de maîtriser l'écosystème React moderne (Hooks, Context API) et le moteur CSS Tailwind v4, tout en préparant le terrain pour une future intégration avec un backend.

## 🎥 Démonstration

**Aperçu :** Le portfolio inclut un mode sombre natif et des transitions fluides.

<div align="center">
  <img src="DemoPortfolio.gif" alt="Charly Ken" height="400" width="800" />
</div>

## ✨ Fonctionnalités

### 🎨 UI/UX & Design System
* **Dark Mode Natif :** Gestion de thème intelligente via Context API et Tailwind (stratégie `class` & `color-scheme`).
* **Responsive Design :** Approche "Mobile First" stricte assurant une compatibilité parfaite du mobile au desktop.
* **Composants Atomiques :** Architecture visuelle basée sur des briques réutilisables (`Card`, `Badge`, `Button`).

### 🛠 Ingénierie Logicielle
* **Type Safety :** Utilisation stricte de TypeScript avec des DTOs (Data Transfer Objects) pour les données (`Project`, `Skill`).
* **Clean Architecture :** Séparation claire entre la logique (Hooks), la vue (Components) et les données.


## 🛠 Stack Technique

| Composant | Technologie | Usage |
| :--- | :--- | :--- |
| **Core** | React 18 | Bibliothèque d'interface utilisateur |
| **Langage** | TypeScript | Typage statique et robustesse |
| **Styling** | Tailwind CSS v4 | Moteur de styles utilitaire (Zero-Runtime) |
| **Icônes** | Lucide React | Système d'icônes SVG optimisé |
| **Build Tool** | Vite | Environnement de développement ultra-rapide |
| **Linting** | ESLint | Qualité et standardisation du code |

## 🚀 Installation (Quick Start)

Pré-requis : **Node.js 18+** installé.

1.  **Cloner le dépôt**
    ```bash
    git clone https://github.com/charlyken/portfolio-charly-keuni.git
    cd portfolio-charly-keuni
    ```

2.  **Installer les dépendances**
    ```bash
    npm install
    ```

3.  **Lancer l'application**
    ```bash
    npm run dev
    ```

4.  **Accéder à l'application**
    > URL : http://localhost:5173

## 🏗 Architecture & Conception

Le projet suit les principes de séparation des responsabilités (**SRP**) et d'encapsulation.

* `src/components/` : Contient les composants isolés (Header, Hero, Projects...). Chaque composant gère sa propre présentation.
* `src/context/` : Gestion de l'état global (Thème) via l'API Context de React, évitant le "Prop Drilling".
* `src/types/` : Centralisation des interfaces TypeScript pour garantir la cohérence des données à travers l'application.

## 💡 Améliorations envisagées

- [ ] **Backend Integration :** Connecter le portfolio à une API pour rendre les projets dynamiques.
- [ ] **Internationalisation (i18n) :** Ajout du support Anglais/Français.
- [ ] **CI/CD :** Pipeline GitHub Actions pour le déploiement automatique.

---

<div align="center">
  <i><small>Développé avec ☕ et rigueur par <a href="https://github.com/charlyken">Charly Keuni</a></small></i>
</div>