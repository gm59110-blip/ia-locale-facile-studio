# Composants tiers

IA Locale Facile Studio ne livre ni moteur ni modèle. L'installation télécharge ces éléments depuis leurs dépôts d'origine, et chacun reste sous sa propre licence.

## Moteurs et outils

| Composant | Licence | Source |
| --- | --- | --- |
| ComfyUI, lancé comme un programme séparé et non modifié | GPL-3.0 | https://github.com/Comfy-Org/ComfyUI |
| ComfyUI-GGUF | Apache 2.0 | https://github.com/city96/ComfyUI-GGUF |
| ComfyUI-AnimateDiff-Evolved | Apache 2.0 | https://github.com/Kosinkadink/ComfyUI-AnimateDiff-Evolved |
| llama.cpp | MIT | https://github.com/ggml-org/llama.cpp |
| PyTorch | BSD 3-Clause | https://github.com/pytorch/pytorch |

## Modèles proposés

| Modèle | Licence | Source |
| --- | --- | --- |
| FLUX.2 Klein 4B | Apache 2.0 | https://huggingface.co/Comfy-Org/Flux-2-Klein-4B |
| Z-Image Turbo | Apache 2.0 | https://huggingface.co/Comfy-Org/Z-Image-Turbo |
| Wan 2.2 TI2V 5B | Apache 2.0, avec des restrictions d'usage | https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B |
| Hotshot-XL | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/hotshotco/Hotshot-XL |
| ControlNet Union SDXL | Apache 2.0 | https://huggingface.co/xinsir/controlnet-union-sdxl-1.0 |
| Real-ESRGAN | BSD 3-Clause | https://github.com/xinntao/Real-ESRGAN |
| Qwen 3 4B, traduction des prompts | Voir la page du modèle | https://huggingface.co/unsloth/Qwen3-4B-Instruct-2507-GGUF |
| Inkling 2 Mini (Thinking Machines Lab), versions GGUF GSQ-RCO de l'ISTA DASLab | Apache 2.0, avec la Model Acceptable Use Policy de Thinking Machines Lab (https://thinkingmachines.ai/model-acceptable-use-policy/) | https://huggingface.co/ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF |
| DeepSeek R1 0528 Qwen3 8B et DeepSeek R1 Distill 7B, 14B, 32B (DeepSeek), versions GGUF d'Unsloth | MIT | https://huggingface.co/deepseek-ai |
| Mistral 7B v0.3, Mistral Nemo, Mistral Small 3.2, Ministral 3 (Mistral AI) | Apache 2.0 | https://huggingface.co/mistralai |
| gpt-oss 20B et 120B (OpenAI), versions GGUF de ggml-org | Apache 2.0, avec la politique d'usage de gpt-oss (https://github.com/openai/gpt-oss/blob/main/USAGE_POLICY) | https://huggingface.co/openai |
| Qwen-Image 2512 et Qwen-Image-Edit 2511 (Alibaba Qwen), versions GGUF d'Unsloth et fichiers Comfy-Org | Apache 2.0 | https://huggingface.co/Qwen |
| Qwen-Image Lightning et Wan 2.2 lightx2v (accélérateurs) | Apache 2.0 | https://huggingface.co/lightx2v |
| Wan 2.2 14B et Wan Animate 2 (Alibaba Wan), versions GGUF de QuantStack et fichiers Comfy-Org | Apache 2.0 | https://huggingface.co/Wan-AI |
| SenseNova U1.6 8B MoT (SenseTime) | Apache 2.0 | https://huggingface.co/sensenova |
| Ming-Image 0.2 Design (inclusionAI) | MIT | https://huggingface.co/Comfy-Org/Ming-Image |
| MOSS-SoundEffect v2.0 (OpenMOSS) | Apache 2.0 | https://huggingface.co/OpenMOSS-Team/MOSS-SoundEffect-v2.0 |
| Kandinsky ImageSR 2.0 et Kandinsky 6.0 VSR 2.0 (Kandinsky Lab), avec leurs extensions ComfyUI | MIT | https://huggingface.co/kandinskylab |
| Ternary Bonsai 2.5 27B (Prism ML) | Apache 2.0 | https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF |
| ACE-Step 1.5 Turbo et 1.5 XL Turbo, musique | MIT (ACE-Step), fichiers ComfyUI publiés sous Apache 2.0 par Comfy-Org | https://huggingface.co/Comfy-Org/ACE-Step-1.5 |

## Mentions demandées par certaines licences

L'application ne contient pas ces modèles : elle les télécharge sur demande depuis leur page officielle.

- **Krea-2 Turbo** : Krea 2 is licensed under the Krea 2 Community License Agreement. For more information, visit
  https://krea.ai/krea-2-licensing. La licence impose un filtrage du contenu : l'application vérifie chaque image créée
  avec ce modèle à l'aide du détecteur Falconsai (nsfw_image_detection), même quand les contenus 18+ sont activés.
- **SDXL Turbo** et **Stable Audio** : Powered by Stability AI. This Stability AI Model is licensed under the Stability AI
  Community License, Copyright © Stability AI Ltd. All Rights Reserved. Licence : https://stability.ai/community-license
  (usage commercial gratuit sous 1 million de dollars de chiffre d'affaires annuel, après inscription).
- **DreamShaper 8** et **AbsoluteReality 1.8.1** (Lykon) : CreativeML OpenRAIL-M, avec les autorisations publiées par
  l'auteur sur Civitai. Leur auteur interdit de vendre ces modèles : l'application ne les télécharge pas, chacun peut
  les ajouter lui-même depuis leur page officielle (installation manuelle).

## Bibliothèques Python

FastAPI et Uvicorn (MIT ou BSD), httpx (BSD), websockets (BSD), Pillow (HPND), psutil (BSD), segno (BSD), PyAV (BSD), pywebview (BSD), uv (MIT ou Apache 2.0).

Les noms de modèles et de sociétés cités ici appartiennent à leurs détenteurs. Cette liste n'indique aucun partenariat.

## Assistant vocal (prévu pour une version suivante, désactivé dans cette version)

- Vosk et le modèle « vosk-model-small-fr-0.22 » : Apache 2.0, Alpha Cephei (https://alphacephei.com/vosk/models).
- faster-whisper : MIT, SYSTRAN ; modèle Whisper small : MIT, OpenAI (https://github.com/SYSTRAN/faster-whisper).
- Piper 2023.11.14-2 : MIT, Michael Hansen (https://github.com/rhasspy/piper), lancé comme programme séparé.
- Voix « fr_FR-mls-medium » de Piper : entraînée sur Multilingual LibriSpeech (OpenSLR 94), CC BY 4.0 (https://www.openslr.org/94/).
