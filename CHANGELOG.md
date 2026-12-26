# Journal des modifications

Toutes les versions d'IA Locale Facile Studio. Le fichier à télécharger s'appelle toujours
`IA-Locale-Facile-Studio.zip` : le lien
<https://github.com/gm59110-blip/ia-locale-facile-studio/releases/latest/download/IA-Locale-Facile-Studio.zip>
donne toujours la dernière version.

## 1.3.9 (27 décembre 2026)

### Concours de la plus belle carte de vœux 2027
- **5 licences Premium à gagner** : crée une carte de vœux 2027 avec Qwen-Image 2512 (gratuit), le modèle qui écrit bien le texte
  dans l'image, et partage-la sur le site avant le **31 janvier 2027 à minuit** (heure de Paris). Le jury choisit les 5 plus
  belles. La bannière de l'onglet Créer mène au règlement.
- La bannière du concours de Noël, terminé, est retirée.

## 1.3.8 (23 décembre 2026)

### Modèles de langue (Premium)
- **Nouveau modèle Muse Glimmer 1.5 30B** (Meta) : code, outils et discussion, voit les images et les vidéos. Deux versions :
  IQ2_XXS pour les cartes de 12 Go et Q3_K_XL pour celles de 16 Go. Licence Apache 2.0, avec la politique d'usage de Meta.
- **Moteur de chat mis à jour** (llama.cpp b13526) : Muse Glimmer 1.5 en a besoin. Il se met à jour au téléchargement du modèle.

### Sécurité et fiabilité
- **Redémarrage guidé après l'achat Premium** : une fenêtre reste affichée avec « Redémarrer maintenant » et « Plus tard »,
  aussi quand une licence offerte arrive toute seule. Plus besoin de passer par l'icône près de l'horloge.
- **Activation manuelle** : dans la fenêtre Premium, un encart repliable permet de coller sa clé puis d'installer le pack (.zip),
  pratique sur un PC hors ligne ou pour réactiver une licence.
- **Pages web ajoutées au chat** : l'appli refuse les adresses du PC ou du réseau local (y compris après une redirection)
  et ne lit que des pages texte de 5 Mo au plus.
- **Mise à jour de l'appli plus sûre** : l'empreinte SHA-256 est obligatoire, les nouveaux composants sont installés avant
  de remplacer le code, et en cas d'erreur l'appli remet automatiquement ses anciens fichiers en place.
- **Envois de fichiers mieux protégés** : images, vidéos, voix et documents sont reçus par morceaux avec une taille maximale,
  sont traités sans figer l'appli, et un envoi trop lourd n'efface plus le document du même nom déjà présent.
- **Édition gratuite** : l'appli n'écoute plus que sur ce PC (l'accès téléphone reste réservé à Premium). Si le port de
  l'appli est déjà pris par un autre logiciel, un message clair s'affiche au lieu d'une fenêtre vide.
- **Rapport de diagnostic** : nouveau bouton « Copier le rapport de diagnostic » dans Réglages > Général (version, carte
  graphique, mémoire, état du moteur et dernières lignes du journal), sans clés, jetons ni nom d'utilisateur Windows.
- **Petites corrections** : une annulation d'installation arrête aussi les programmes lancés en arrière-plan, deux
  sauvegardes ne peuvent plus démarrer en même temps, et les copies de sécurité de l'agent de code ne s'écrasent plus.

### Corrections
- **Effets sonores et voix** : l'appli attend que la mémoire du moteur d'images soit libérée avant de lancer le moteur audio, refait
  l'essai une fois en cas d'arrêt brutal ou de carte graphique pleine, et n'affiche plus un avertissement technique à la place de l'erreur.
- **Images et vidéos** : si la lecture d'un modèle échoue parce que la mémoire vive est presque pleine, l'appli libère la mémoire et recommence une fois.
- **Résultat introuvable** : une création terminée n'est plus signalée comme ratée quand le moteur écrit son historique avec retard.
- **Partage des sons** : le modèle utilisé est enregistré avec chaque musique et chaque effet.

## 1.3.7 (19 décembre 2026)

### Concours d'images IA spécial Noël
- **Date corrigée sur la bannière** : le concours se termine le **24 décembre 2026 à minuit** (heure de Paris), comme
  l'indique le règlement. La bannière de l'onglet Créer affichait par erreur le 25 décembre.

## 1.3.6 (13 décembre 2026)

### Mises à jour de l'appli (gratuite et Premium)
- **L'appli se met à jour toute seule** : au démarrage, elle regarde sur GitHub si une nouvelle version est publiée
  (une seule requête) et propose de l'installer avant de travailler hors ligne, avec les nouveautés de la version.
  Un clic télécharge le zip officiel, vérifie son empreinte SHA-256, remplace le code de l'appli et la redémarre.
  Python, le moteur, les modèles, les créations et les réglages sont gardés ; en Premium, les fonctions Premium restent
  en place et le pack de la nouvelle version est récupéré au redémarrage.
- **Au choix** : « Plus tard », « Ignorer cette version », et une case pour couper la vérification automatique (le bouton
  « Vérifier maintenant » reste dans Réglages > Général). Une création ou un entraînement en cours bloque l'installation.
- **Nouvelle fenêtre de démarrage** : l'appli, tes modèles et l'accès depuis le téléphone (QR code, adresse et code)
  côte à côte. Fenêtre masquée : elle ne revient que pour annoncer une nouvelle version de l'appli.

### Atelier LoRA (Premium)
- **États enregistrés pendant l'entraînement** : tous les 100 ou 200 pas, le LoRA est enregistré et testé sur 1 à 10
  images d'essai (prompts, nombre, graine, taille, pas, guidage, force et prompt négatif choisis avant le lancement).
  Les images arrivent une par une, groupées par état, avec la même graine d'un état à l'autre pour comparer. Chaque état
  peut devenir le LoRA final ou être gardé à part, même pendant l'entraînement : utile si le LoRA finit surentraîné.
- **Réglages adaptés à ton PC** : l'appli lit la mémoire vidéo et la mémoire vive, puis choisit pour chaque modèle la
  meilleure qualité qui tient en mémoire (définition, rang, poids bf16 ou fp8, déchargement), et explique ses choix.
- **FLUX.2 Klein 4B** : nouvel entraîneur intégré à Studio, comme pour SDXL. Le sujet est appris dès 200 étapes, sans
  bouillie de pixels, en environ 2 secondes par étape sur une carte de 12 Go (modèle stocké en fp8, 7 Go de mémoire vidéo ; en
  bf16 dès 16 Go), et le PC ne plante plus. Le LoRA s'entraîne sur **FLUX.2 Klein 4B · Base**, la version faite pour
  l'entraînement (à télécharger dans Modèles), et s'utilise sur le Klein 4B habituel en 4 étapes : l'entraînement direct
  sur le Klein 4B distillé abîme les images, il est désactivé avec une explication.
- **Cartes Intel Arc** : l'entraînement SDXL et SD 1.5 utilise aussi les cartes Intel Arc, et l'atelier lit leur mémoire
  vidéo pour choisir ses réglages.
- **SDXL et SD 1.5** : l'optimiseur reprend où il en était entre deux étapes d'entraînement, pour un apprentissage régulier.
- **Z-Image** : entraînement sur **Z-Image Base · bf16** avec l'entraîneur intégré (environ 2,5 secondes par étape sur 12 Go,
  modèle stocké en fp8), puis utilisation du LoRA sur Z-Image Turbo en 8 étapes ou sur Base. Personnages, animaux,
  styles : le sujet est fidèlement reproduit. L'entraînement direct sur Turbo est désactivé avec une explication.
- **Wan 2.2 TI2V 5B (vidéo)** : nouveau, l'atelier entraîne des LoRA vidéo sur **Wan 2.2 TI2V 5B · fp16** (à télécharger
  dans Modèles). Le personnage ou l'univers s'apprend sur des images, puis s'utilise en texte → vidéo et en image → vidéo.
  Environ 1 seconde par étape sur une carte de 12 Go. Les LoRA s'appliquent désormais aussi à la génération vidéo Wan 5B.

### Nouveaux modèles
- **Chroma1-HD** (Premium) : modèle d'image ouvert de 8,9 milliards de paramètres, styles très variés, en 26 étapes.
  Versions fp8, GGUF de Q2 à Q8 et bf16 (17,8 Go). La version **Q4_K_M** est offerte dans l'édition gratuite : elle tient dans
  une carte de 8 Go.
- **Chroma1-Flash** (Premium) : Chroma1-HD avec le guidage intégré, une image en une douzaine d'étapes. Versions GGUF et bf16.
- **Z-Image Base** (Premium) : la version non distillée de Z-Image, avec plus de variété et un vrai prompt négatif, en
  25 étapes. C'est la meilleure base pour entraîner un LoRA Z-Image. Versions int8 (6,2 Go), bf16 (12,3 Go) et GGUF.
- **Qwen-Image 2.1** et **Qwen-Image 2.1 Turbo** (ajout manuel) : créer et retoucher avec le même modèle, texte lisible
  dans l'image, en 25 étapes ou en 8 étapes. Licence Qwen Research (pas d'usage commercial) : le modèle s'installe à la
  main depuis la page Modèles, après avoir pris connaissance de sa licence.
- **Fibo 2.0 Dev** et **Fibo 2.0 Edit Turbo** (ajout manuel) : création et retouche sur consigne écrite par Bria, entraîné
  sur des images sous licence. Licence CC BY-NC 4.0 (pas d'usage commercial), installation manuelle.

### Ideogram 4.6 Dev
- **Retoucher une zone** et **étendre l'image** fonctionnent maintenant avec Ideogram 4.6 (menu Éditer) : seule la zone
  peinte, ou la partie ajoutée sur les côtés, est recalculée, le reste garde exactement ses pixels. Avant, ces outils
  affichaient « Cette fonction demande FLUX.2 Klein, FLUX.3 ou SDXL ».

### Cartes graphiques
- **Intel Arc** : nom de la carte affiché proprement partout (fini les « xpu » et les ® ou ™), message clair sur la
  mémoire partagée et la vitesse.
- **Versions « 4 bits NVIDIA » (nvfp4)** : réservées aux cartes NVIDIA, accélérées sur les RTX série 50. Sur une autre carte
  (NVIDIA plus ancienne, Intel Arc), l'appli ne les conseille plus et l'indique sur la ligne de la version : elle choisit
  une version 8 bits ou GGUF.
- **Sans carte graphique compatible** : l'appli l'explique dès l'accueil (création d'images et de vidéos avec une carte
  NVIDIA ou Intel Arc d'au moins 6 Go ; l'assistant IA fonctionne sans). Les cartes AMD ne sont pas prises en charge.

## 1.3.5 (10 décembre 2026)

### Nouveau modèle : Ideogram 4.6 Dev
- **Ideogram 4.6 Dev** rejoint le catalogue (édition gratuite) : le modèle ouvert d'Ideogram, très fort pour le texte dans
  l'image (affiches, logos), qui crée des images et les retouche sur consigne écrite, en 12 étapes. Avec une image de
  départ, il ne change que ce que tu demandes et remet le reste à l'identique ; d'autres images peuvent servir de référence.
- Deux versions : **int8** (9,6 Go, conseillée pour les cartes de 12 à 16 Go) et **bf16** (18,6 Go, pour 24 Go et plus).
- Fichiers officiels d'Ideogram, derrière une acceptation de licence : accepte la licence sur la page Hugging Face du
  modèle, puis ajoute ton jeton d'accès dans Réglages > Comptes. Licence Ideogram 4.6 Non-Commercial : usage commercial
  seulement sous 1 million de dollars de chiffre d'affaires annuel.
- Un fichier Ideogram 4.6 (.safetensors) déjà sur ton disque est reconnu tout seul.

### Moteur
- **ComfyUI passe en version 0.48.1**, nécessaire pour Ideogram 4.6. La mise à jour se fait toute seule au démarrage ; tes
  modèles et extensions sont gardés.

## 1.3.4 (9 décembre 2026)

### Benchmarks du site
- **Temps de calcul plus justes** : quand tu partages une création, l'appli indique si c'était la première génération du
  modèle (son temps compte alors le chargement du modèle, le site l'écarte des moyennes).
- **Mémoire vidéo réellement utilisée** : la VRAM occupée au plus haut pendant le calcul part avec le partage, pour dire
  sur le site quelles cartes peuvent vraiment faire tourner chaque modèle.
- **PC portable sur batterie ou sur secteur**, et un **identifiant anonyme du PC** (une empreinte, impossible à remonter
  jusqu'à toi) pour compter combien de PC différents confirment un temps.
- Ces nouvelles infos s'affichent dans la fenêtre de confirmation avant l'envoi, comme les autres.

### Divers
- Description de FLUX.2 Klein 9B corrigée dans le catalogue.

## 1.3.3 (7 décembre 2026)

### Premium
- **Pack Premium réessayé tout seul** : si le téléchargement des fonctions Premium échoue juste après l'activation de la
  licence, l'appli réessaie automatiquement toutes les 15 minutes, sans redemander la licence. Le message de bienvenue ne dit
  plus « tout est débloqué » tant que le pack n'est pas installé.

### Sécurité et confidentialité
- **Téléphone** : un appareil inutilisé depuis 60 jours doit de nouveau saisir le code PIN.
- **Concours de Noël** : la fin du concours est calculée à l'heure de Paris, quel que soit le fuseau du PC.
- **Politique de confidentialité** réécrite : vérification de licence, pseudo et partages envoyés au site, modération,
  concours, suppression de ses données, accès depuis le téléphone.

## 1.3.2 (6 décembre 2026)

### Partager sur le site
- **Checkpoints choisis depuis le disque** : une création faite avec un checkpoint de « Déjà sur ton disque » se partage
  maintenant sur la fiche du modèle quand ce fichier est exactement celui d'un modèle du catalogue (même nom de fichier,
  même taille). Concerne notamment Animagine XL, Illustrious XL, les variantes SDXL (Juggernaut XL, RealVisXL, DreamShaper XL,
  Playground, Proteus, SSD-1B, Segmind Vega...) et SDXL Base, Refiner et Lightning. Rien n'est deviné d'après un nom approchant :
  un fichier différent reste non partageable. Les créations déjà faites avec ces fichiers en profitent aussi.

## 1.3.1 (6 décembre 2026)

### Concours d'images IA spécial Noël
- **5 licences Premium à gagner** : crée une image sur le thème de Noël avec FLUX.2 Klein 4B (gratuit) et partage-la
  sur le site avant le 24 décembre 2026 à minuit. Bannière dans l'onglet Créer, avec le lien vers le règlement.
- **Les gagnants passent en Premium tout seuls** : l'édition gratuite vérifie au démarrage, puis toutes les 6 heures,
  si une licence attend ce PC (achat terminé ou licence offerte), l'active et installe le pack Premium. Seul le code
  du PC est envoyé, comme lors d'un achat.

### Partager ses créations sur le site
- **Partager sur le site** (bouton sur chaque image faite avec un modèle du catalogue) : l'image d'origine, marquée
  « générée par IA », part sur la fiche du modèle avec ses réglages, la carte graphique et le temps de calcul.
  Un pseudo est demandé la première fois (Réglages > Comptes) ; chaque partage est vérifié par IA Locale Facile avant
  d'être visible. Rien ne part sans ton clic sur « Envoyer ».
- **Recréer dans Studio** : sur le site, le bouton d'une image partagée ouvre l'appli avec son prompt et ses réglages
  (lien ialf://recreer), prêts à relancer.

### Aussi dans cette version
- Fiche ACE-Step 1.5 XL Turbo : mention d'estimation retirée.
- Corrections mineures de l'affichage du partage.

## 1.3.0 (5 décembre 2026)

### Nouvel onglet Modèles : le catalogue IA Locale Facile
- **Catalogue repensé** : recherche, filtre par configuration (toutes, compatible avec ma carte, 6 à 24 Go et plus) et
  six catégories repliables avec leur nombre de modèles : images, vidéos, musique et sons, assistant IA, checkpoints
  SDXL / SD 1.5 et outils. Une ligne par modèle : taille, mémoire vidéo minimale, Gratuit / Premium / Installé.
- **IA Match** : chaque modèle et chaque version indique s'il est compatible avec ton PC, juste, ou trop lourd. Le
  calcul se fait sur ton PC, rien n'est envoyé.
- **Mini-fiche au clic** : résumé, points forts, limites, vitesse, réglages conseillés, choix de la version, licence
  et page officielle, avec Installer, Débloquer avec Premium ou Ajout manuel. Emplacements « Meilleurs partages » et
  bouton « Voir la page du modèle » préparés pour les pages du site.

### Installer un modèle depuis le site
- **Liens « Installer dans Studio »** sur ia-locale-facile.fr : un clic ouvre la fiche du modèle dans l'appli (appli
  ouverte ou fermée). Rien n'est téléchargé sans ton clic sur « Installer ». Les liens s'activent ou se retirent dans
  Réglages > Comptes.
- **Catalogue en ligne signé** : de nouveaux modèles peuvent arriver sans attendre une nouvelle version de l'appli.
  Le catalogue est vérifié par une signature numérique avant d'être lu. Seuls des fichiers .safetensors et .gguf
  hébergés sur Hugging Face ou GitHub sont acceptés, avec une empreinte SHA-256 contrôlée au téléchargement. Un modèle
  intégré à l'appli n'est jamais remplacé. Lecture au démarrage au plus une fois par jour, et bouton « Actualiser le
  catalogue » ; hors ligne, l'appli garde son catalogue et le dernier catalogue valide reçu.
- Bouton « Proposer mon modèle » pour suggérer un modèle au catalogue.

### FLUX.3 Klein
- **Réécriture officielle du prompt** (option des réglages avancés, désactivée par défaut) : le modèle publié par
  Black Forest Labs réécrit ton texte avant la création, avec les réglages de leur workflow officiel. À télécharger
  dans Modèles > Outils, en trois versions (int8, w4a8, bf16) ; environ 10 Go de mémoire vidéo en plus.
- FLUX.3 Klein Base : 50 étapes et guidage 3,5 par défaut, comme le conseille Black Forest Labs.

### Transparence (règlement européen sur l'IA, article 50)
- **Les sons créés sont marqués comme générés par IA** : métadonnées signées lisibles par machine dans les fichiers
  WAV, FLAC et MP3 (type de source IPTC « trainedAlgorithmicMedia »), conservées dans la copie MP3. Pas de filigrane
  dans le son. Réglages > Vérifier un fichier lit maintenant aussi les sons. Un message prévient si une création n'a
  pas pu être marquée.

### Aussi dans cette version
- Tout le contenu de la 1.2.2 (onglet Comptes en édition gratuite, lien vers la politique de confidentialité,
  notice de Black Forest Labs).
- Traductions anglaises du nouvel onglet Modèles.

## 1.2.2 (5 décembre 2026)

- **Réglages > Comptes est visible dans l'édition gratuite**, pour coller le jeton Hugging Face qu'exige FLUX.3 Klein.
  La clé Civitai reste réservée à l'édition Premium.
- Lien vers la politique de confidentialité du site (Réglages, rubrique « À propos »).
- Notice d'attribution de Black Forest Labs pour FLUX.3 Klein ajoutée aux licences tierces.

## 1.2.1 (5 décembre 2026)

### Édition Premium : ouverture de la vente
- **L'édition Premium s'achète depuis l'application** (Réglages > Licence) : 19,99 € en prix de lancement, paiement
  unique par PayPal, licence sans abonnement et sans limite de durée pour un PC. La clé et les fonctions Premium
  s'installent toutes seules après le paiement.
- Bouton « Commander et payer » et lien vers les conditions générales de vente avant le paiement.

### Atelier LoRA (Premium)
- **L'entraînement SDXL et SD 1.5 est de retour** : un nouvel entraîneur suit la méthode éprouvée de kohya et remplace
  celui du moteur, qui dégradait les images. Environ 1,1 s par étape en 1024 px sur une carte de 12 Go, et 7 Go de
  mémoire vidéo au maximum. Les LoRA sont enregistrés au format kohya, lisible aussi par Forge, A1111 et les autres
  outils. Ce module est distribué sous licence GPL-3.0.

### Nouveaux modèles dans l'édition gratuite (pas encore essayés par l'éditeur : marqués « Non essayé » dans l'appli)
- **FLUX.3 Klein passe dans l'édition gratuite**, avec les fichiers officiels de Black Forest Labs pour ComfyUI
  (6 versions : distillé et Base, en int8, NVFP4 et BF16). Ces fichiers demandent un compte Hugging Face : accepte la
  licence sur la page du modèle, puis colle ton jeton d'accès dans Réglages > Comptes. Le filtre de contenu vérifie
  chaque image, comme le demande sa licence (FLUX Kommunity License).
- **Catalogue SDXL élargi** : SDXL-Lightning 4 et 8 étapes, SDXL Refiner 1.0, SSD-1B, Segmind Vega, Proteus V0.5,
  Juggernaut XL v9, CyberRealistic XL V10, RealVisXL V4.0 Lightning, Animagine XL 3.1 et Playground v2.5, chacun avec
  les réglages conseillés par son auteur, plus le VAE SDXL fp16 fix et le LoRA d'accélération LCM-LoRA SDXL.
- **DreamShaper XL Turbo** passe dans l'édition gratuite.

### Licences
- **SDXL Turbo** n'est plus téléchargé par l'application (licence Stability AI Community, qui demande une inscription) :
  ajout manuel seulement.
- Licences affichées corrigées : Real-ESRGAN (BSD-3-Clause), Kandinsky ImageSR 2.0 et 6.0 VSR (MIT), ControlNet SD 1.5
  (OpenRAIL, d'après lllyasviel/ControlNet-v1-1), Détecteur de contenu (Apache 2.0, d'après Falconsai). La licence de
  chaque checkpoint et de chaque outil est affichée avec un lien vers sa page officielle, et les modèles pas encore
  essayés portent la mention « Non essayé ».
- Méthodes d'échantillonnage DPM++ SDE et DPM++ 3M SDE ajoutées pour les modèles qui les conseillent.

### Corrections
- La fenêtre et la barre des tâches affichent l'icône de l'application au lieu de celle de Python, et l'épinglage
  relance bien l'application.
- Un checkpoint choisi depuis le disque reprend les réglages conseillés de sa fiche du catalogue.

### Documents
- Conditions générales de vente, licence d'utilisation et liste des composants tiers mises à jour (licences de tous
  les modèles proposés, règles d'usage OpenRAIL et Stability AI). Licence d'utilisation, article 4 : règle générale sur
  les usages interdits des modèles, et règles propres à Krea 2, FLUX.3 Klein, Playground v2.5 et gpt-oss.

## 1.2.0 (1er décembre 2026)

### Nouveaux modèles dans l'édition gratuite
- **Qwen-Image 2512** : images détaillées et texte lisible dans l'image (affiches, logos), en 4 étapes. 6 versions.
- **Qwen-Image-Edit 2511** : retouche une image sur simple consigne écrite (changer un objet, un texte, une matière),
  ou combine jusqu'à 3 images. 6 versions.
- **SenseNova U1.6 8B MoT** (version int8, 8 étapes) : crée et retouche des images avec le même modèle.
- **MOSS-SoundEffect v2.0** : bruitages et ambiances jusqu'à 30 secondes en 48 kHz (Audio > Effets). Il s'installe avec
  son propre moteur au premier téléchargement.
- **Kandinsky ImageSR 2.0** : nouvel agrandisseur qui recrée les détails, à choisir dans « Agrandisseur » (réglages de
  création) ou pour le bouton Agrandir.
- **Modèles de langue** : DeepSeek R1 0528 (8B) et Ministral 3 3B.

### Nouveautés de l'édition Premium
- **Copier un mouvement (Wan Animate 2)** : ton personnage reprend les gestes d'une vidéo (danse, marche, salut...).
- **Wan 2.2 14B** texte vers vidéo et image vers vidéo, en 4 étapes, 6 versions chacun.
- **Ming-Image 0.2 Design** : affiches, pages web et mises en page avec du texte.
- **SenseNova U1.6** en bf16 et en version rapide (4 étapes).
- **Agrandir une vidéo (Kandinsky 6.0 VSR 2.0)** : réservé aux très grosses machines (16 Go de mémoire vidéo et 64 Go
  de mémoire vive au minimum).
- **Modèles de langue** : DeepSeek R1 (7B, 32B), Mistral 7B, Mistral Nemo, Mistral Small 3.2 en précision haute,
  Ministral 3 (8B, 14B), gpt-oss 20B et 120B (très grosse machine), et Ternary Bonsai 2.5 27B pour coder des applis
  Windows et Android.

### Moteur
- **ComfyUI passe en version 0.46** : la mise à jour se fait toute seule au premier lancement (environ une minute).
  Tes modèles, créations et réglages ne sont pas touchés.

### Catalogue
- 197 versions de modèles d'images, de vidéo, d'audio et d'outils (28 familles) et 26 modèles de langue, dont 151
  installables en un clic avec Premium.
- MiniMax-H3-Image n'est pas proposé : sa licence l'interdit dans l'Union européenne, au Royaume-Uni, en Corée du Sud
  et aux États-Unis. Kandinsky 6.0 (vidéo avec son) non plus : son décodeur audio est sous licence non commerciale.

## 1.1.1 (30 novembre 2026)

### Corrections
- **Corrections mineures apportées** à l'interface (Gratuite et Premium). Tes modèles, créations et réglages ne sont
  pas touchés.
- L'entraînement LoRA SDXL et SD 1.5 (Premium) reste en pause : il reviendra dans la 1.1.2.

## 1.1.0 (29 novembre 2026)

### Vidéo
- **Vidéos jusqu'à 30 secondes (Premium)** : au-delà de 15 s, la vidéo est calculée en deux parties ; la seconde part de
  la dernière image de la première, puis les deux sont assemblées. L'édition gratuite reste limitée à 15 s.

### Voix
- **Moteur de voix Chatterbox installable en un clic** (Modèles, ou onglets Voix off et Clonage de voix) : environ 7 Go
  avec PyTorch et le modèle multilingue, à part du moteur d'images. Licence MIT (Resemble AI). Correction de
  l'enregistrement du fichier audio, qui échouait avec les versions récentes de torchaudio.

### Atelier LoRA (Premium)
- **Entraînement SDXL et SD 1.5 en pause, en cours de correction** : les images se dégradaient au fil de l'entraînement.
  Il revient dans la 1.1.1. Les autres modèles (FLUX.2 Klein, FLUX.3, Z-Image, Krea-2...) restent disponibles.

### Licences des modèles
- **Krea-2 Turbo** : chaque image est vérifiée par le détecteur de contenu, comme l'exige sa licence (le détecteur doit
  être installé) ; la mention de la licence Krea 2 est affichée avant le téléchargement.
- **SDXL Turbo** : mention « Powered by Stability AI » et avis de licence Stability AI.
- **DreamShaper 8 et AbsoluteReality 1.8.1** : leur auteur interdit de vendre le modèle ; l'appli ne les télécharge
  plus, ils restent utilisables par ajout manuel.

### Chat
- **Nouveau modèle Inkling 2 Mini** (Premium, Thinking Machines Lab, 26 milliards de paramètres, voit les images), en deux
  versions compressées par l'ISTA : IQ3_S (11,4 Go, environ 10,5 Go de mémoire vidéo, conseillée) et IQ2_S (9 Go, environ
  8 Go de mémoire vidéo). Licence Apache 2.0, avec la politique d'usage acceptable de Thinking Machines Lab.
- Le moteur de chat pour la carte graphique passe à llama.cpp b12720. Un modèle qui demande un moteur plus récent
  affiche « Mettre à jour le moteur » (environ 40 Mo) : le modèle n'est pas retéléchargé.

### Musique
- **ACE-Step 1.5, le modèle de musique de base, devient téléchargeable dans l'édition gratuite** (il était jusqu'ici réservé
  à Premium).
- **Nouveau (Premium) : ACE-Step 1.5 XL Turbo**, plus riche en voix et en arrangements (20 Go, licence MIT).
- MiniMax-Music3 : sa licence n'est pas Apache 2.0, comme indiqué jusqu'ici, mais la « MiniMax-Music3 Community
  License ». L'appli ne propose plus son téléchargement ; un modèle déjà installé reste utilisable en Premium, sous ce nom.
- Le choix du moteur de musique ne propose que les moteurs permis par ton édition.
- Nouveaux styles : **Libre (selon le prompt)**, où le modèle de langue choisit le style, le tempo, la tonalité et la
  mesure d'après ton contexte ; **Rap US**, **Duo libre**, **Duo rap** et **Duo rap et R'n'B**.
- **Correction de la durée** : la durée, les réglages et les textes modifiés juste avant de cliquer sur « Générer »
  n'étaient pas pris en compte (la musique partait avec l'ancienne valeur, par exemple 90 s au lieu de 180 s). Même
  correction pour les voix off et les effets.
- **Correction** : la durée des audios affichée dans la galerie était doublée pour les fichiers stéréo.

### Page Modèles
- Les cartes des modèles de langue n'affichent plus les étiquettes internes « web » et « paris ».
- MiniMax-Music3 n'apparaît plus dans la liste, sauf s'il est déjà installé.
- La corbeille ne s'affiche plus que pour une version installée, ou dont le fichier principal est sur le disque
  (avant : aussi pour les versions dont seul un fichier partagé, comme l'encodeur de texte, était présent).
- Chatterbox (voix) : la carte propose maintenant l'installation, au lieu d'un « Absent » sans action.
- « Déjà sur ton disque » : un même fichier trouvé dans plusieurs dossiers n'apparaît plus qu'une fois, avec ses autres
  emplacements en note.

### Édition gratuite
- Les réglages des fonctions Premium s'affichent verrouillés (🔒) au lieu de paraître modifiables : options
  administrateur, règles de l'assistant de code et du téléphone, import de LoRA et de checkpoints, recherche
  hebdomadaire de modèles, nombre d'images à la suite. Le serveur les refuse aussi.
- Seul le modèle de langue de base (Qwen 3 4B) peut être choisi dans l'édition gratuite : un autre fichier GGUF posé
  dans le dossier des modèles relève de l'installation manuelle, réservée à Premium.

## 1.0.1 (26 novembre 2026)

### Cartes graphiques
- **Plusieurs cartes NVIDIA** : toutes les cartes sont maintenant détectées, pas seulement la première. Une machine
  à 2 RTX 5090 s'affiche « 2x RTX 5090 (2×32 Go) ». Les images et les vidéos se calculent sur la première carte, et
  le chat répartit le modèle de langue sur toutes les cartes.
- **Mémoire unifiée (NVIDIA GB10, DGX Spark)** : quand `nvidia-smi` ne donne pas de mémoire vidéo (« N/A »), l'appli
  compte la mémoire partagée de la machine au lieu de conclure qu'il n'y a pas de carte NVIDIA.
- **Grosses cartes (Premium)** : l'installation propose d'office des modèles plus capables selon la mémoire vidéo :
  Z-Image Turbo pour les images à partir de 16 Go, LTX-2.5 pour la vidéo à partir de 24 Go (et 32 Go de mémoire vive).
  L'édition gratuite garde FLUX.2 Klein 4B et Wan 2.2 5B, dans la meilleure déclinaison qui tient dans la carte.

### Création
- Le prompt est traduit dès l'envoi, pendant que la carte calcule la création précédente : les files d'attente
  avancent plus vite.

### Téléchargement
- Le fichier de la version s'appelle désormais `IA-Locale-Facile-Studio.zip`, sans numéro de version, pour que les
  liens de téléchargement ne changent plus d'une version à l'autre.

## 1.0.0 (20 novembre 2026)
- Première version publique.
