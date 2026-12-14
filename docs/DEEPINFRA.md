# DeepInfra pour NitroAI

NitroAI utilise DeepInfra pour exécuter `meta-llama/Llama-3.3-70B-Instruct-Turbo`. OpenRouter reste déconnecté et aucun fournisseur de secours ne prend le relais.

## Configuration

La connexion DeepInfra fournit les secrets côté serveur `LOVABLE_API_KEY` et `UDC_DEEPINFRA_API_KEY`. Ils ne doivent jamais apparaître dans le navigateur ou le dépôt. Les appels passent par le connecteur Lovable vers les endpoints compatibles OpenAI de DeepInfra :

- `/v1/openai/chat/completions` pour les réponses Llama en streaming ;
- `/v1/openai/embeddings` avec `Qwen/Qwen3-Embedding-8B` pour les documents.

Les vecteurs attendus ont 4096 dimensions, comme ceux déjà enregistrés. Toute réponse d’une autre dimension est refusée avant l’écriture dans la bibliothèque.

## Confidentialité et consentement

Les messages sont transmis à DeepInfra pour générer une réponse. Les souvenirs et extraits de documents ne sont inclus que lorsque leurs options sont activées. L’indexation externe d’un document exige le consentement explicite de l’utilisateur ; sans consentement, le fichier peut rester stocké dans sa bibliothèque privée sans être indexé.

## Disponibilité

Le compte DeepInfra doit disposer d’un solde positif pour l’inférence. Une erreur 402 est présentée clairement et aucune réponse n’est inventée. La recherche web est désactivée tant qu’aucun service de recherche compatible n’est connecté. La version hors ligne reste distincte et exécute son modèle localement dans le navigateur.
