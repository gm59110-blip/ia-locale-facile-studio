<p align="center">
  <img src="images/logo.png" width="96" alt="Logo IA Locale Facile Studio">
</p>

<h1 align="center">IA Locale Facile Studio</h1>

<p align="center">
  <b>Ton studio de création IA, 100 % sur ton PC.</b><br>
  Images, vidéos, chat et audio, sans abonnement, sans cloud, sans compte.<br>
  L'application s'installe toute seule et choisit les modèles adaptés à ta carte graphique.
</p>

<p align="center">
  <a href="https://github.com/gm59110-blip/ia-locale-facile-studio/releases/latest/download/IA-Locale-Facile-Studio.zip"><b>⬇️ Télécharger la dernière version (gratuite)</b></a> ·
  <a href="https://www.ia-locale-facile.fr/ia-locale-facile-studio?utm_source=github&utm_medium=readme&utm_campaign=readme-studio">Présentation et captures sur www.ia-locale-facile.fr</a>
</p>

![L'écran Créer : l'image apparaît en grand au-dessus du prompt](images/creer.jpg)

## 💌 Concours : la plus belle carte de vœux 2027, 5 licences Premium à gagner

<p align="center"><a href="https://www.ia-locale-facile.fr/concours-voeux-2027?utm_source=github&utm_medium=readme&utm_campaign=concours-voeux-2027"><img src="images/concours-voeux-2027.webp" width="640" alt="Concours de la plus belle carte de vœux 2027 : 5 licences Premium à gagner"></a></p>

Crée ta carte de vœux 2027 avec Qwen-Image 2512 (gratuit), le modèle qui écrit bien le texte dans l'image, et partage-la sur le site avec le bouton « Partager sur le site » avant le **31 janvier 2027 à minuit** (heure de Paris). Le jury choisit les 5 plus belles, et les gagnants passent en Premium automatiquement au plus tard le 10 février 2027. Il faut une carte graphique d'au moins 10 à 12 Go. [Lire le règlement du concours](https://www.ia-locale-facile.fr/concours-voeux-2027?utm_source=github&utm_medium=readme&utm_campaign=concours-voeux-2027)

## Nouveautés de la version 1.3.8

La version 1.3.8 d'IA Locale Facile Studio (édition gratuite) apporte notamment :

- **Muse Glimmer 1.5 30B (Premium).** Nouveau modèle de langue de Meta pour le code, les outils et la discussion. Il voit les images et les vidéos. Deux versions : IQ2_XXS pour les cartes de 12 Go et Q3_K_XL pour celles de 16 Go. Licence Apache 2.0, avec la politique d'usage de Meta.
- **Moteur de chat llama.cpp b13526.** Muse Glimmer 1.5 en a besoin. Le moteur se met à jour au téléchargement du modèle.
- **Redémarrage guidé après l'achat Premium.** Une fenêtre reste affichée avec « Redémarrer maintenant » et « Plus tard », aussi quand une licence offerte arrive toute seule.
- **Activation manuelle.** Dans la fenêtre Premium, un encart repliable permet de coller sa clé puis d'installer le pack (.zip), pratique sur un PC hors ligne ou pour réactiver une licence.
- **Rapport de diagnostic.** Dans Réglages > Général, « Copier le rapport de diagnostic » copie la version, la carte graphique, la mémoire, l'état du moteur et les dernières lignes du journal, sans clés, jetons ni nom d'utilisateur Windows.
- **Mises à jour plus sûres.** L'empreinte SHA-256 est obligatoire. En cas d'erreur, l'application remet automatiquement ses anciens fichiers en place.
- **Édition gratuite.** L'application n'écoute plus que sur ce PC ; l'accès téléphone reste réservé à Premium.

Le détail figure dans le [journal des modifications](CHANGELOG.md).

## Pourquoi IA Locale Facile Studio ?

- **Tout reste chez toi.** Tes prompts, tes images et tes conversations ne quittent jamais ton PC. Une fois les modèles
  téléchargés, l'application fonctionne **sans Internet**.
- **Pas d'abonnement, pas de crédits.** Tu crées autant que tu veux : seule ta carte graphique travaille.
- **Zéro configuration.** Pas de ligne de commande, pas de nœuds à brancher : un double-clic sur `Demarrer.cmd`,
  l'application prépare tout et te propose les modèles qui tournent bien sur ta machine.
- **Des modèles récents et libres.** FLUX.2 Klein, Wan 2.2, Qwen3… téléchargés depuis les pages officielles de leurs
  auteurs, avec leur licence affichée.
- **Toujours à jour.** Au démarrage, l'application te propose la nouvelle version et l'installe en un clic, en gardant
  tes modèles, tes créations et tes réglages. L'empreinte SHA-256 est obligatoire ; en cas d'erreur, les anciens
  fichiers sont remis en place.
- **Propre.** Tout est installé dans le dossier de l'application : pour désinstaller, tu supprimes le dossier.

## Ce que tu peux faire

| | |
|---|---|
| 🎨 **Créer** | Images à partir d'un texte, en français : le prompt est traduit et enrichi pour le modèle. Styles prêts à l'emploi, formats, file d'attente, image de référence en un clic. |
| ✏️ **Retoucher** | Retouche précise, retirer le fond, changer le format, modifier le texte d'une image, restyler, portrait pro, photo de profil… |
| 🎬 **Vidéo** | Courtes vidéos à partir d'un texte ou d'une image (Wan 2.2). |
| 💬 **Chat** | Un assistant de conversation local : réponses structurées, tableaux, export PDF/Word/Excel, et il peut te proposer un prompt d'image prêt à lancer. En Premium, Muse Glimmer 1.5 30B voit aussi les images et les vidéos. |
| 🖼️ **Bibliothèque** | Toutes tes créations, avec leur prompt, favoris, recherche et diaporama. |
| 🎞️ **Studio** | Mini-films et mangas : chaque plan part de la dernière image du précédent, pour garder la continuité. |
| 🎵 **Audio** | Musique, voix off, effets sonores et génériques, avec édition et export MP3, selon les modèles installés. |

<table>
  <tr>
    <td><img src="images/chat.jpg" alt="Le chat local avec un tableau récapitulatif et une illustration proposée"></td>
    <td><img src="images/bibliotheque.jpg" alt="La bibliothèque des créations"></td>
  </tr>
  <tr>
    <td align="center"><i>Le chat, 100 % local</i></td>
    <td align="center"><i>La bibliothèque</i></td>
  </tr>
</table>

## Configuration nécessaire

- **Windows 10 ou 11** (64 bits).
- **Carte graphique NVIDIA ou Intel Arc** avec au moins **6 Go** de mémoire vidéo (8 Go ou plus conseillés). Sur Intel Arc,
  l'application installe le moteur Intel (XPU).
- **16 Go** de mémoire vive, **40 Go** d'espace disque libre.
- Une connexion Internet **pour l'installation** et le téléchargement des modèles seulement.

## Installation

1. Télécharge [**`IA-Locale-Facile-Studio.zip`**](https://github.com/gm59110-blip/ia-locale-facile-studio/releases/latest/download/IA-Locale-Facile-Studio.zip) (toujours la dernière version ;
   le détail de chaque version est dans la page [**Releases**](../../releases/latest) et dans le [journal des modifications](CHANGELOG.md)).
2. Décompresse-le où tu veux (par exemple dans `Documents`). Évite `Program Files`.
3. Ouvre le dossier et double-clique sur **`Demarrer.cmd`**.
   Windows peut afficher un avertissement pour un fichier venu d'Internet : clique sur « Informations complémentaires »
   puis « Exécuter quand même ». Le fichier est court et lisible : tu peux l'ouvrir avec le Bloc-notes pour voir ce
   qu'il fait.
4. La première fois, l'application prépare son propre Python, puis s'ouvre et te propose d'installer le moteur et les
   modèles choisis pour ton PC. Compte de 20 minutes à une heure selon ta connexion.

Les fois suivantes, `Demarrer.cmd` ouvre l'application en quelques secondes, **même hors ligne**.

<details>
<summary><b>Pour les utilisateurs avancés</b></summary>

- L'application crée son **propre environnement Python isolé** dans son dossier (`runtime/` et `.venv/`) : ton Python,
  tes variables d'environnement et tes autres outils IA ne sont ni modifiés ni utilisés.
- Le moteur de génération est **ComfyUI** (logiciel libre, GPL-3.0), téléchargé dans `engine/` à une version figée et
  testée. Le chat utilise **llama.cpp** (b13526 dans la version 1.3.8).
- Les modèles déjà présents sur ton disque (dossiers ComfyUI, Forge, etc.) peuvent être **détectés et utilisés sur place**,
  sans copie (édition Premium).
- Les créations sont **marquées comme générées par IA** (métadonnées et filigrane invisible), comme l'exige le règlement
  européen sur l'IA.
- Vérifie l'intégrité du zip avec le fichier `.sha256.txt` publié à côté :
  `certutil -hashfile IA-Locale-Facile-Studio.zip SHA256`.

</details>

## Éditions

![La page Modèles : chaque modèle indique sa licence et s'il est adapté à ton PC](images/modeles.jpg)

| | Gratuite | Premium |
|---|---|---|
| **Prix** | Gratuite, sans limite de durée | 19,99 € jusqu'au 4 janvier 2027 (prix de lancement), ensuite 29,99 €. Paiement unique, sans abonnement |
| **Images** | FLUX.2 Klein 4B, Qwen-Image et Qwen-Image-Edit, SenseNova U1.6, Ideogram 4.6 Dev, Chroma1-HD (version Q4), Stable Diffusion 1.5, SDXL | tous les modèles du catalogue (Z-Image Turbo et Base, Chroma1-HD et Chroma1-Flash, Ming-Image, FLUX.1 schnell, FLUX.2 Klein Base…) |
| **Vidéos** | Wan 2.2 (5B) | les autres modèles vidéo du catalogue (Wan 2.2 14B, LTX-2.5…) et « Copier un mouvement » (Wan Animate 2) |
| **Modèles** | catalogue gratuit | recherche sur Hugging Face et Civitai, installation manuelle, import, dossiers de modèles existants |
| **Fonctions** | création, retouche, traduction du prompt, chat, bibliothèque | LoRA, séries d'images, atelier LoRA (SDXL, SD 1.5, FLUX.2 Klein, Z-Image et LoRA vidéo Wan 2.2), Muse Glimmer 1.5 30B, assistant de code et applis Android, accès depuis le téléphone, options administrateur |

**L'édition gratuite est la version d'essai** : même moteur, même installation, même interface. Si elle fonctionne sur
ton PC, l'édition Premium y fonctionnera aussi. L'édition Premium s'achète directement dans l'application
(Réglages > Licence) et s'installe toute seule après le paiement. Une fenêtre propose alors de redémarrer
maintenant ou plus tard. Tu peux aussi coller ta clé et installer le pack (.zip) à la main, utile hors ligne
ou pour réactiver une licence. Conditions générales de vente : https://www.ia-locale-facile.fr/cgv

## Modèles et licences

L'application ne contient aucun modèle : elle propose des liens vers les pages officielles de leurs auteurs. Chaque
modèle a sa propre licence, affichée avant le téléchargement quand elle pose des conditions. Les modèles sous licence
non commerciale ne sont pas proposés en téléchargement.

## Questions fréquentes

**Est-ce que mes images partent sur Internet ?**
Non. Tout est calculé sur ton PC. L'application ne se connecte que pour télécharger le moteur et les modèles, et quand tu
le demandes (mise à jour des modèles, achat de l'édition Premium).

**Ça marche sans carte NVIDIA ?**
Oui, avec une carte Intel Arc : l'application installe le moteur Intel (XPU). Sans carte graphique compatible, seuls le chat et la
bibliothèque fonctionnent. Essaie l'édition gratuite : elle te le dira.

**Comment désinstaller ?**
Ferme l'application et supprime son dossier. Rien n'est installé ailleurs sur le PC.

**Y a-t-il une assistance ?**
L'application est fournie en l'état, sans assistance. Des tutoriels et des tests de matériel sont publiés sur
[www.ia-locale-facile.fr](https://www.ia-locale-facile.fr).

## Pour aller plus loin

- [Le guide complet de l'application](https://www.ia-locale-facile.fr/post/ia-locale-facile-studio-appli-ia-locale?utm_source=github&utm_medium=readme&utm_campaign=readme-guide) : toutes les fonctions, écran par écran.
- [Pinokio, Stability Matrix ou IA Locale Facile Studio : lequel choisir ?](https://www.ia-locale-facile.fr/post/pinokio-stability-matrix-ou-studio-comparatif?utm_source=github&utm_medium=readme&utm_campaign=readme-comparatif) : un comparatif honnête, avec les limites de chacun.
- [Quelle RTX pour l'IA locale ?](https://www.ia-locale-facile.fr/post/comparatif-rtx-pour-la-génération-d-image-et-de-vidéo-ia-locale?utm_source=github&utm_medium=readme&utm_campaign=readme-rtx) : quelle carte graphique choisir.

## Documents

- [Licence d'utilisation](docs/LICENCE-UTILISATEUR.md)
- [Conditions générales de vente](docs/CGV.md)
- [Confidentialité](docs/CONFIDENTIALITE.md)
- [Mentions légales](docs/MENTIONS-LEGALES.md)
- [Logiciels et modèles tiers](THIRD_PARTY_NOTICES.md)

---

*English: IA Locale Facile Studio is a fully local AI creation studio for Windows (images, video, chat, audio). No
subscription, no cloud: everything runs on your own NVIDIA GPU. The interface is available in English, German and
Spanish (Settings > Language). Version 1.3.8 adds Muse Glimmer 1.5 30B (Premium), llama.cpp b13526, guided restart
after a Premium purchase, manual activation, a diagnostic report and safer updates. Download the free edition:
[IA-Locale-Facile-Studio.zip](https://github.com/gm59110-blip/ia-locale-facile-studio/releases/latest/download/IA-Locale-Facile-Studio.zip).*

<sub>IA Locale Facile Studio est un logiciel propriétaire, gratuit dans son édition gratuite. Le code n'est pas libre :
voir la [licence d'utilisation](docs/LICENCE-UTILISATEUR.md). Les noms de modèles et de logiciels cités appartiennent à
leurs propriétaires ; l'application n'est affiliée à aucun d'eux.</sub>
