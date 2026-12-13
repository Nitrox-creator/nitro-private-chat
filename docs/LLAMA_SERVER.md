# Llama sur un serveur dédié

OpenRouter est déconnecté de NitroAI. Aucun message ni document n’est envoyé à ce fournisseur, et aucun autre fournisseur ne le remplace automatiquement.

## État actuel

Le serveur d’inférence n’est pas encore connecté. Le chat renvoie une erreur explicite, avant l’enregistrement de messages ou l’acquisition d’un verrou de génération. L’indexation est suspendue avant toute modification des documents ou des vecteurs existants. La bibliothèque, l’historique et les souvenirs restent conservés.

## Hébergement requis

L’hébergement actuel de NitroAI ne peut pas installer ni exécuter un modèle Llama téléchargé. Il faut un serveur dédié disposant de la mémoire et des ressources nécessaires au modèle choisi, avec un service d’inférence tel qu’Ollama, llama.cpp ou vLLM.

Pour connecter ce serveur, fournir son adresse HTTPS, le service d’inférence utilisé et la référence exacte du modèle installé. Les éventuels identifiants seront configurés de façon sécurisée, jamais dans le navigateur ni dans le dépôt.

La recherche Internet devra également être raccordée séparément : le service de recherche OpenRouter n’est plus disponible. L’indexation exige un modèle d’embeddings compatible avec les vecteurs existants ; ne pas réutiliser ceux-ci avec un autre modèle sans migration explicite.

La version hors ligne du navigateur est distincte et reste inchangée.