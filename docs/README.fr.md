<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <strong>Français</strong> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="84" height="84" alt="Image Discreet Mode · Icône">
</p>

<h1 align="center">Image Discreet Mode</h1>

<p align="center">
  Atténuez les images d’une page et affichez en clair celle qui vous intéresse. Image Discreet Mode mémorise vos préférences pour chaque site.
</p>

<p align="center">
  <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode" alt="Version stable v1.3.0"></a> <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode?include_prereleases&amp;label=preview" alt="Préversion v1.3.1-rc.1"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.0/Image-Discreet-Mode.v1.3.0.7z">Version stable · v1.3.0 · 7z</a></strong> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip">Préversion · v1.3.1-rc.1 · ZIP</a> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases">Toutes les versions</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/stable-dark-chrome-fr.png">
    <img src="screenshots/stable-light-chrome-fr.png" width="920" alt="Panneau de la version stable en anglais avec une opacité de 30 % et les commandes flottantes">
  </picture>
</p>

<p align="center">
  <em>Version stable v1.3.0 · La montagne est épinglée à pleine opacité. La mer reste à 30 %. Les captures montrent l’extension dans Chrome for Testing sur un article local de démonstration illustré de dessins originaux.</em>
</p>

[Installer dans Chrome](#installer-dans-chrome) · [Régler l’affichage d’un site](#régler-laffichage-dun-site) · [Examiner une seule image](#examiner-une-seule-image) · [Réglages du panneau](#réglages-du-panneau) · [Limites](#limites) · [Questions fréquentes](#questions-fréquentes) · [Développement et tests](#développement-et-tests) · [Historique](#historique) · [Auteur et licence](#auteur-et-licence)

## Installer dans Chrome

Chrome pour ordinateur doit prendre en charge Manifest V3 et autoriser les extensions non empaquetées. Le JavaScript et les styles CSS des deux versions sont indépendants du processeur. Aucune compilation ni installation de Node.js n’est nécessaire pour naviguer.

1. Extrayez **l’archive stable 7z** avec un outil compatible ou utilisez le **ZIP du code source**. Pour essayer le nouveau panneau, choisissez plutôt le **ZIP de la préversion**. Conservez une seule version dans un dossier permanent.
2. Ouvrez `chrome://extensions/` et activez le **Mode développeur**.
3. Cliquez sur **Charger l’extension non empaquetée** et sélectionnez le dossier contenant directement `manifest.json`. Actualisez les pages ouvertes.

[Code source ZIP · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip) · [Notes de version · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [Notes de version · v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)

> Pour mettre à jour une installation locale, remplacez les fichiers dans le dossier d’origine, cliquez sur l’icône de rechargement de l’extension, puis actualisez la page.

## Régler l’affichage d’un site

Survolez la poignée à droite. Faites glisser la barre de titre pour déplacer le panneau. Cliquez sur l’icône de la barre d’outils Chrome pour afficher ou masquer le panneau.

| Commande | Effet |
| --- | --- |
| **Masquer, atténuer, flouter ou redimensionner** | Modifiez l’aspect des images en conservant leur place dans la page. Le mode en niveaux de gris s’applique à toute la page. |
| **Réglage rapide de l’opacité** | Cliquez sur **♦** dans la version stable ou sur **◐** dans la préversion. Déplacez la palette à votre guise. **−** atténue les images et **+** les rend plus visibles, même lorsque le panneau est replié. |
| **Réinitialiser** | Rétablit la visibilité, l’opacité, le flou et la taille sans modifier le mode en niveaux de gris. |
| **Désactiver sur ce site** | Désactive le panneau et les effets pour cet hôte. Cliquez sur l’icône de la barre d’outils pour les réactiver. |

## Examiner une seule image

**Essayez dans une galerie.** Réglez l’opacité des images à **30 %** et faites un clic droit sur le bouton rond de la première photo. Elle seule retrouve son aspect initial.

<p align="center">
  <img src="screenshots/pin-chrome-fr.png" width="660" alt="Première image épinglée à pleine opacité, deuxième image atténuée et commandes flottantes en haut à droite">
  <br><em>Réglage de l’opacité du site avec le panneau replié</em>
</p>

Lorsque les images sont atténuées, floutées ou masquées, survolez une image et utilisez le bouton rond dans le coin supérieur droit.

- **Maintenez le bouton gauche enfoncé** pour afficher l’image. Relâchez-le pour rétablir l’effet.
- **Faites un clic droit** pour épingler l’image. Répétez le geste pour la détacher.
- **Tournez la molette** sur le bouton pour régler uniquement cette image. Désactivez le masquage et détachez l’image au préalable. Actualiser la page ou modifier l’opacité du site efface les réglages individuels d’opacité.

<p align="center">
  <img src="screenshots/preview-wheel-chrome-fr.png" width="660" alt="Indicateur de la préversion à 50 % sur la mer et réglage du site à 30 %">
  <br><em>Dans la préversion, un cran de molette vers le haut fait passer cette image de 30 % à 50 %. La palette indique toujours 30 % pour le site.</em>
</p>

### Paliers d’opacité

Le curseur est plus précis près de zéro. À mi-course, il conserve 8 % de l’opacité initiale.

| Position | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Opacité relative (%) | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## Réglages du panneau

La version stable adopte le chinois traditionnel pour un navigateur en chinois et l’anglais dans les autres cas. La préversion propose l’anglais, le chinois traditionnel ou simplifié, le japonais, le coréen et l’espagnol. Pour un navigateur en français, l’interface reste en anglais.

Les effets sont enregistrés localement par nom d’hôte. Le thème, l’opacité du panneau, la position et la visibilité de la palette ainsi que la langue de la préversion sont communs à tous les sites.

<p align="center">
  <img src="screenshots/preview-settings-chrome-fr.png" width="850" alt="Panneau sombre de la préversion en anglais avec choix de la langue, thème, opacité du panneau et des images à 30 %">
  <br><em>Préversion · v1.3.1-rc.1</em>
</p>

## Limites

- Les effets couvrent les images, les boutons de formulaire de type image et certains arrière-plans CSS de la page principale. Les cadres intégrés, vidéos, canevas et certains fonds complexes sont exclus.
- Les images peuvent être téléchargées ou apparaître brièvement avant le chargement des réglages. L’extension améliore le confort visuel sans bloquer les requêtes réseau.

## Questions fréquentes

**Le panneau a disparu. Comment le retrouver ?**

Ouvrez une page HTTP ou HTTPS ordinaire et cliquez sur l’icône de la barre d’outils pour afficher le panneau ou réactiver le site. Actualisez les onglets déjà ouverts lors de l’installation.

**Pourquoi un ancien réglage réapparaît-il ?**

Dans la version 1.3.0, un élément réutilisé peut rester épinglé et une opacité individuelle peut subsister après réinitialisation. Actualisez la page pour effacer les deux. La préversion corrige ces cas lors des changements de source détectés et de la réinitialisation.

## Développement et tests

Le service worker transmet les commandes de la barre d’outils à l’onglet actif. Les scripts de contenu détectent les nouvelles images, appliquent les effets et affichent le panneau dans un Shadow DOM. Les préférences sont enregistrées dans le stockage local de Chrome.

Exécutez le test des réglages à la racine du dépôt avec Node.js 24. La seconde commande est réservée à la préversion et utilise Chrome avec des API d’extension simulées.

```sh
node tests/settings.test.cjs
node tests/browser.cjs
```

[Reproduire les captures](capture.cjs)

## Historique

- [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1) · Préversion — Six langues, affichage des pourcentages, corrections des curseurs et de la réinitialisation, moins de parcours complets de la page.
- [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · Version stable — Palette flottante et réglage individuel à la molette.

[Journal complet](../CHANGELOG.md) · [Toutes les versions](https://github.com/7mentori/Image-Discreet-Mode/releases)

## Auteur et licence

Les commits Git sont signés du nom Ronnie. Propriétaire du dépôt · [7mentori](https://github.com/7mentori)

Aucune licence n’est déclarée dans le dépôt.
