# Isnov Ionic Demo

Application Ionic qui vérifie que les composants Syncfusion fonctionnent dans une app mobile. Elle
reprend les quatre écrans et les données fictives de la démo web Isnov Analytics Demo, dans une structure Ionic (en-têtes et
onglets) empaquetée en APK Android avec Capacitor.

**Stack :** Ionic 9, Angular 21 (standalone, avec zone.js), Capacitor 8, Tailwind CSS v4, Syncfusion EJ2 35.2.12.

**Version web :** [syncfusion-angular-demo](https://github.com/BrightkyEfoo/syncfusion-angular-demo).

## Aperçu

Émulateur Pixel Tablet, Android 16, paysage.

| Tableau de bord                              | Transactions                              |
| -------------------------------------------- | ----------------------------------------- |
| ![Tableau de bord](docs/captures/1-dash.jpg) | ![Transactions](docs/captures/3-grid.jpg) |
| **Analyse (Pivot Table)**                    | **Planning**                              |
| ![Analyse](docs/captures/8-expand.jpg)       | ![Planning](docs/captures/13-plan.jpg)    |

## Lancer dans le navigateur

Prérequis : Node `^20.19`, `^22.12` ou `>=24`.

```bash
npm install
npm start        # http://localhost:4200
npm run build    # build de production dans dist/
npm test         # tests unitaires
```

## Lancer sur Android

Prérequis : JDK 21, SDK Android 36 (`ANDROID_HOME` défini), et un émulateur ou un appareil.

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug      # ou : bash gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

Pour ouvrir le projet dans Android Studio : `npx cap open android`. Après toute modification du code
web, relancer `npm run build` puis `npx cap sync android`.

## Clé de licence Syncfusion

`npm install` crée `src/environments/environment.ts` (ignoré par git) depuis le modèle. Y renseigner
`syncfusionLicenseKey`. Sans clé, le bandeau « trial version » s'affiche : c'est normal.

## Structure

```
android/                    projet natif Android (Capacitor)
capacitor.config.json       identifiant et dossier web de l'app
src/app/
├── tabs/                   barre d'onglets Ionic
├── shared/page-shell/      en-tête et contenu Ionic autour de chaque écran
├── pages/                  écrans Syncfusion
├── core/                   styles, français, thème
└── data/                   générateur de transactions à seed fixe
```

| Onglet       | Composant Syncfusion     | Package                             |
| ------------ | ------------------------ | ----------------------------------- |
| Accueil      | Chart, AccumulationChart | `@syncfusion/ej2-angular-charts`    |
| Transactions | Data Grid                | `@syncfusion/ej2-angular-grids`     |
| Analyse      | Pivot Table              | `@syncfusion/ej2-angular-pivotview` |
| Planning     | Schedule                 | `@syncfusion/ej2-angular-schedule`  |

## Résultats sur tablette Android (émulateur)

| Point                                  | Constat                                                                                            |
| -------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Quatre écrans, navigation par onglets  | Fonctionnent, sans erreur en console                                                               |
| Grid : filtre au toucher               | Fonctionne                                                                                         |
| Pivot : déplier, graphique, field list | Fonctionnent. La field list passe en interface mobile                                              |
| Scheduler                              | En-tête compact, rendez-vous en plein écran                                                        |
| Export Excel                           | Aucun fichier dans Téléchargements. Une écriture native (`@capacitor/filesystem`) est à développer |
| Glisser-déposer de la grouping bar     | Non obtenu au toucher simulé, à vérifier sur appareil réel                                         |
| Menu de filtre de la Grid              | Le bas peut passer sous la barre d'onglets                                                         |
| iOS, appareil physique, performance    | Non testés                                                                                         |

## Points d'attention

- **Ionic 9** : les composants standalone s'importent depuis `@ionic/angular`, le sous-chemin
  `/standalone` n'existe plus.
- **Preflight de Tailwind** : il annule la marge du titre Ionic, rétablie dans `src/styles.css`.
- **Mode** : l'interface est forcée en Material (`mode: 'md'`) dans `app.config.ts`.
- **Versions** : les packages Syncfusion sont figés en 35.2.12 et alignés par les `overrides` de `package.json`.
- **Autres pièges Syncfusion** (styles, police, services, thèmes) : voir le README de la démo web.
