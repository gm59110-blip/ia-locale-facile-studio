# Journal des modifications

Toutes les versions d'IA Locale Facile Studio. Le fichier à télécharger s'appelle toujours
`IA-Locale-Facile-Studio.zip` : le lien
<https://github.com/gm59110-blip/ia-locale-facile-studio/releases/latest/download/IA-Locale-Facile-Studio.zip>
donne toujours la dernière version.

## 1.1.1 (30 novembre 2026)

### Correctif urgent
- **Fenêtre entièrement noire au lancement (Gratuite et Premium)** : dans la 1.1.0, une faute de frappe dans le fichier
  de l'interface (un retour à la ligne au milieu d'un texte, dans la liste des modèles) empêchait toute l'interface de se
  charger. L'application s'affiche de nouveau normalement. Aucune autre modification : tes modèles, créations et
  réglages ne sont pas touchés.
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
