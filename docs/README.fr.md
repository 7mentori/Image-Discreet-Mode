# Image Discreet Mode

[English](../README.md) · [繁體中文](README.zh-TW.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Français** · [Español](README.es.md)

Atténuez les images d’une page et affichez en clair celle qui vous intéresse. Image Discreet Mode mémorise vos préférences pour chaque site.

**[Version stable · v1.3.0 ZIP](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip)**　 · 　[Préversion · v1.3.1-rc.1 ZIP](https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip)　 · 　Chrome Manifest V3

![Panneau de la version stable en anglais avec une opacité de 30 % et les commandes flottantes](images/stable-fr.png)

_Captures de l’extension en fonctionnement dans Chrome for Testing sur une page locale de démonstration avec des illustrations originales. L’image ci-dessus montre la version 1.3.0._

## Installer dans Chrome

1. Téléchargez le **ZIP du code source stable** ci-dessus et décompressez-le dans un dossier permanent. Pour essayer le nouveau panneau, choisissez plutôt le **ZIP de la préversion**. Une seule version suffit.
2. Ouvrez `chrome://extensions/` et activez le **Mode développeur**.
3. Cliquez sur **Charger l’extension non empaquetée** et sélectionnez le dossier contenant directement `manifest.json`. Actualisez les pages ouvertes.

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

![Première image épinglée à pleine opacité, deuxième image atténuée et commandes flottantes en haut à droite](images/pin-fr.png)

Lorsque les images sont atténuées, floutées ou masquées, survolez une image et utilisez le bouton rond dans le coin supérieur droit.

- **Maintenez le bouton gauche enfoncé** pour afficher l’image. Relâchez-le pour rétablir l’effet.
- **Faites un clic droit** pour épingler l’image. Répétez le geste pour la détacher.
- **Tournez la molette** sur le bouton pour régler uniquement cette image. Désactivez le masquage et détachez l’image au préalable. Actualiser la page ou modifier l’opacité du site efface les réglages individuels d’opacité.

### Paliers d’opacité

Le curseur est plus précis près de zéro. À mi-course, il conserve 8 % de l’opacité initiale.

| Position | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Opacité relative (%) | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## Réglages du panneau

La version stable adopte le chinois traditionnel pour un navigateur en chinois et l’anglais dans les autres cas. La préversion propose l’anglais, le chinois traditionnel ou simplifié, le japonais, le coréen et l’espagnol. Pour un navigateur en français, l’interface reste en anglais.

Les effets sont enregistrés localement par nom d’hôte. Le thème, l’opacité du panneau, la position et la visibilité de la palette ainsi que la langue de la préversion sont communs à tous les sites.

**Préversion · v1.3.1-rc.1**

![Panneau sombre de la préversion en anglais avec choix de la langue, thème, opacité du panneau et des images à 30 %](images/panel-fr.png)

## Limites

- Les effets couvrent les images, les boutons de formulaire de type image et certains arrière-plans CSS de la page principale. Les cadres intégrés, vidéos, canevas et certains fonds complexes sont exclus.
- Les images peuvent être téléchargées ou apparaître brièvement avant le chargement des réglages. L’extension améliore le confort visuel sans bloquer les requêtes réseau.

---

[Reproduire les captures](capture.cjs) · [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)
