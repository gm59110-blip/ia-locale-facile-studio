# Confidentialité

IA Locale Facile Studio fonctionne sur ton PC. Tes prompts, tes images, tes vidéos et tes conversations restent sur ton PC :
rien n'est envoyé à l'éditeur tant que tu ne choisis pas toi-même de partager une création (voir plus bas). L'application ne
contient ni pistage ni publicité.

## Connexions à Internet

L'application ne se connecte que dans ces cas :

| Quand | Vers | Ce qui est transmis |
|---|---|---|
| Installation du moteur et des modèles | github.com, pypi.org, download.pytorch.org, huggingface.co | La demande de téléchargement (ton adresse IP est visible de ces sites) |
| Modèle qui exige un compte | huggingface.co | Ton jeton d'accès Hugging Face, si tu l'as enregistré |
| Recherche de modèles (édition Premium) | huggingface.co, civitai.com | Les mots recherchés, et ta clé Civitai si tu l'as enregistrée |
| Achat de l'édition Premium | paypal.com, serveur de licences de l'éditeur | Le code de ton PC (un identifiant haché, sans donnée personnelle), pour créer ta clé |
| Édition gratuite : licence en attente (au démarrage, puis toutes les 6 heures) | Serveur de licences de l'éditeur | Le code de ton PC, pour savoir si une licence t'attend (achat terminé ailleurs, lot gagné à un concours) |
| Vérification des mises à jour | github.com | La demande de la dernière version |
| Catalogue des modèles (au démarrage, au plus une fois par jour, et bouton « Actualiser le catalogue ») | raw.githubusercontent.com | La demande du fichier du catalogue, rien d'autre |
| Pseudo et partage d'une création (seulement si tu le fais) | www.ia-locale-facile.fr (site de l'éditeur, hébergé par Wix) | Voir « Partage sur le site » ci-dessous |
| « Recréer dans Studio » depuis le site | www.ia-locale-facile.fr | L'identifiant de la création publiée que tu veux refaire |

Une fois reçue, la clé Premium est vérifiée sur ton PC, sans connexion.

## Partage sur le site (facultatif)

Le partage n'a lieu que si tu cliques sur « Partager » et que tu confirmes. La fenêtre de partage te montre avant l'envoi
tout ce qui part.

- **Pseudo** : pour partager, tu choisis un pseudo. Le site garde ton pseudo, le code de ton PC, une empreinte (hachage)
  d'un secret créé par l'application, la version de Studio et, si tu en as une, l'indication que ta licence Premium est
  valide. Ton nom, ton e-mail et ton adresse ne sont pas demandés.
- **Création partagée** : l'image, son prompt, le modèle et ses réglages, la graine, la résolution, la carte graphique,
  sa mémoire vidéo et le temps de calcul. Ces mesures servent aux benchmarks affichés sur les fiches des modèles.
- **Modération** : chaque partage attend la validation de l'éditeur avant d'être publié. Tant qu'il n'est pas validé, il
  n'apparaît pas sur le site. Une fois publié, il est visible de tous avec ton pseudo.
- **Concours** : si tu gagnes un lot, la licence est créée pour le code de ton PC et récupérée automatiquement par
  l'application.
- **Suppression** : pour retirer une création publiée ou ton pseudo, écris à l'éditeur depuis la page Contact du site.

## Ce qui est gardé sur ton PC

- `data/` (dans le dossier de l'application) : réglages, code PIN, licence, historique des conversations, appareils
  mémorisés, jetons d'accès que tu as saisis.
- `outputs/` : tes créations. `models/` : les modèles téléchargés.
- `%LOCALAPPDATA%\IA Locale Facile Studio\` : ton pseudo et le secret qui le protège (`communaute.json`), et d'autres
  réglages propres à ta session Windows.

Supprimer le dossier de l'application supprime ce qu'il contient. Le dossier `%LOCALAPPDATA%\IA Locale Facile Studio\`
reste : supprime-le aussi pour tout effacer. Ce qui a été partagé sur le site n'est pas effacé par là (voir
« Suppression » ci-dessus).

## Téléphone (édition Premium)

Le téléphone se connecte directement au PC sur ton réseau local, avec un code PIN. Rien ne passe par un serveur
extérieur. La connexion n'est pas chiffrée (HTTP) : utilise-la sur un réseau de confiance, comme le Wi-Fi de ta maison.
Un téléphone qui ne s'est pas connecté depuis 60 jours doit saisir de nouveau le code PIN.

## Achat de l'édition Premium

Les données liées à l'achat (e-mail, code du PC, paiement) sont décrites dans les conditions générales de vente.
