# Composants tiers

IA Locale Facile Studio ne livre ni moteur ni modèle. L'installation télécharge ces éléments depuis leurs dépôts d'origine, et chacun reste sous sa propre licence.

## Moteurs et outils

| Composant | Licence | Source |
| --- | --- | --- |
| ComfyUI, lancé comme un programme séparé et non modifié | GPL-3.0 | https://github.com/Comfy-Org/ComfyUI |
| `app/lora_trainer.py` (pack Premium), qui importe des modules de ComfyUI : distribué sous la même licence | GPL-3.0 | fichier livré en code source |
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
| Real-ESRGAN | BSD-3-Clause | https://github.com/xinntao/Real-ESRGAN/blob/master/LICENSE |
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
| Stable Diffusion 1.5 | CreativeML OpenRAIL-M, avec des restrictions d'usage | https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5 |
| SDXL Base 1.0 (Stability AI) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0 |
| RealVisXL V5 (SG161222) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/SG161222/RealVisXL_V5.0 |
| Animagine XL 4.0 (Cagliostro Lab) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/cagliostrolab/animagine-xl-4.0 |
| Illustrious XL 2.0 (OnomaAI Research) | CreativeML OpenRAIL-M, avec des restrictions d'usage | https://huggingface.co/OnomaAIResearch/Illustrious-XL-v2.0 |
| Counterfeit V3.0 (gsdf) | CreativeML OpenRAIL-M, avec des restrictions d'usage | https://huggingface.co/gsdf/Counterfeit-V3.0 |
| DreamShaper XL Turbo v2.1 (Lykon) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/Lykon/dreamshaper-xl-v2-turbo |
| FLUX.3 Image Klein (Black Forest Labs), fichiers officiels pour ComfyUI | FLUX Kommunity License v1.0 : https://huggingface.co/black-forest-labs/flux-3-image-klein-comfy/blob/main/LICENSE.md | https://huggingface.co/black-forest-labs/flux-3-image-klein-comfy |
| Ideogram 4.6 Dev (Ideogram), fichiers officiels pour ComfyUI | Ideogram 4.6 Non-Commercial License : https://huggingface.co/ideogram-ai/Ideogram-4.6-dev/blob/main/model_licenses/LICENSE-IDEOGRAM-4-6-NON-COMMERCIAL | https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy |
| SDXL-Lightning 4 et 8 étapes (ByteDance) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/ByteDance/SDXL-Lightning |
| SDXL Refiner 1.0 (Stability AI) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/stabilityai/stable-diffusion-xl-refiner-1.0 |
| SDXL VAE fp16 fix (madebyollin) | MIT | https://huggingface.co/madebyollin/sdxl-vae-fp16-fix |
| LCM-LoRA SDXL (Latent Consistency) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/latent-consistency/lcm-lora-sdxl |
| SSD-1B et Segmind Vega (Segmind) | Apache 2.0 | https://huggingface.co/segmind/SSD-1B · https://huggingface.co/segmind/Segmind-Vega |
| Proteus V0.5 (dataautogpt3) | Apache 2.0 | https://huggingface.co/dataautogpt3/ProteusV0.5 |
| Juggernaut XL v9 (RunDiffusion) | CreativeML OpenRAIL-M, avec des restrictions d'usage | https://huggingface.co/RunDiffusion/Juggernaut-XL-v9 |
| CyberRealistic XL V10 (cyberdelia) | CreativeML OpenRAIL-M, avec des restrictions d'usage | https://huggingface.co/cyberdelia/CyberRealisticXL |
| RealVisXL V4.0 Lightning (SG161222) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/SG161222/RealVisXL_V4.0_Lightning |
| Animagine XL 3.1 (Cagliostro Lab) | CreativeML Open RAIL++-M, avec des restrictions d'usage | https://huggingface.co/cagliostrolab/animagine-xl-3.1 |
| Playground v2.5 (Playground) | Playground v2.5 Community License : https://huggingface.co/playgroundai/playground-v2.5-1024px-aesthetic/blob/main/LICENSE.md | https://huggingface.co/playgroundai/playground-v2.5-1024px-aesthetic |
| ControlNet 1.1 SD 1.5, fichiers fp16 de comfyanonymous | OpenRAIL, d'après lllyasviel/ControlNet-v1-1 (https://huggingface.co/lllyasviel/ControlNet-v1-1), avec des restrictions d'usage | https://huggingface.co/comfyanonymous/ControlNet-v1-1_fp16_safetensors |
| LTX-2.5 distilled (Lightricks), versions GGUF d'Unsloth et fichiers comfyicu | LTX-2.x Community License Agreement : usage commercial gratuit sous 10 millions de dollars de chiffre d'affaires annuel, usages interdits de son annexe A | https://huggingface.co/Lightricks/LTX-2.5 |
| FLUX.1 schnell (Black Forest Labs), versions GGUF de city96 | Apache 2.0 | https://huggingface.co/black-forest-labs/FLUX.1-schnell |
| MOSS-Image (OpenMOSS), fichiers Comfy-Org | Apache 2.0 | https://huggingface.co/Comfy-Org/MOSS-Image |
| BiRefNet, retirer le fond, fichiers Comfy-Org | MIT | https://huggingface.co/Comfy-Org/BiRefNet |
| Détecteur de contenu, version ONNX d'onnx-community | Apache 2.0, d'après Falconsai/nsfw_image_detection (https://huggingface.co/Falconsai/nsfw_image_detection) | https://huggingface.co/onnx-community/nsfw_image_detection-ONNX |
| Gemma 4 E4B et 12B (Google) | Apache 2.0 | https://huggingface.co/google |
| Phi-4 reasoning plus (Microsoft), version GGUF d'Unsloth | MIT | https://huggingface.co/microsoft/Phi-4-reasoning-plus |
| Devstral Small 2 (Mistral AI), version GGUF de LM Studio | Apache 2.0 | https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512 |
| Qwen 3, Qwen 3.5, Qwen 2.5 Coder et Qwen3 Coder (Alibaba Qwen), versions GGUF d'Unsloth et de LM Studio | Apache 2.0 | https://huggingface.co/Qwen |
| Chatterbox (Resemble AI), voix | MIT | https://github.com/resemble-ai/chatterbox |

Les restrictions d'usage des licences CreativeML OpenRAIL-M et Open RAIL++-M (annexe A : pas de contenu illégal, pas
d'atteinte aux mineurs, pas de désinformation, pas de diffamation, pas de données personnelles utilisées pour nuire, etc.)
s'appliquent à toute personne qui utilise ces modèles avec l'application. Le texte complet de chaque licence est sur la
page du modèle ; celui de SDXL : https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0/blob/main/LICENSE.md

## Mentions demandées par certaines licences

L'application ne contient pas ces modèles : elle les télécharge sur demande depuis leur page officielle.

- **Krea-2 Turbo** : Krea 2 is licensed under the Krea 2 Community License Agreement. For more information, visit
  https://krea.ai/krea-2-licensing. La licence impose un filtrage du contenu : l'application vérifie chaque image créée
  avec ce modèle à l'aide du détecteur Falconsai (nsfw_image_detection), même quand les contenus 18+ sont activés.
- **FLUX.3 Image Klein** : FLUX Kommunity License v1.0 (https://huggingface.co/black-forest-labs/flux-3-image-klein-comfy/blob/main/LICENSE.md) ;
  usage commercial des images seulement sous 5 millions de dollars de chiffre d'affaires annuel, affiliés compris. La
  licence impose un filtrage du contenu : l'application vérifie chaque image créée avec ce modèle à l'aide du détecteur
  Falconsai (nsfw_image_detection), même quand les contenus 18+ sont activés. Les fichiers sont téléchargés avec le
  compte Hugging Face de l'utilisateur, après qu'il a accepté la licence sur la page officielle.
  L'application ne contient ni ne redistribue aucun fichier de FLUX.3 Klein.
  Notice d'attribution de Black Forest Labs (NOTICE.md, reproduite telle quelle) :

  > This FLUX Model is licensed by Black Forest Labs Inc. under the FLUX Kommunity License. Copyright Black Forest Labs Inc. IN NO EVENT SHALL BLACK FOREST LABS INC. BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH USE OF THIS MODEL.

- **Ideogram 4.6 Dev** : Ideogram 4.6 Non-Commercial License
  (https://huggingface.co/ideogram-ai/Ideogram-4.6-dev/blob/main/model_licenses/LICENSE-IDEOGRAM-4-6-NON-COMMERCIAL) ;
  usage commercial seulement pour les entreprises sous 1 million de dollars de chiffre d'affaires annuel ; le proposer à
  d'autres comme service en ligne demande un accord avec Ideogram. Les fichiers sont téléchargés avec le compte Hugging
  Face de l'utilisateur, après qu'il a accepté la licence sur la page officielle. L'application ne contient ni ne
  redistribue aucun fichier d'Ideogram 4.6 Dev.
- **Playground v2.5** : Playground v2.5 is licensed under the Playground v2.5 Community License.
- **SDXL Turbo** et **Stable Audio** (Stability AI Community License, https://stability.ai/community-license) : l'application
  ne les télécharge plus. Chacun peut les ajouter lui-même (installation manuelle), après inscription auprès de Stability AI.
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
