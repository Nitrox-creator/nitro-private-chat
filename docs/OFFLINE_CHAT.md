# NitroAI · Chat Llama hors connexion

Cette archive contient une page HTML autonome et le moteur WebLLM. Le modèle Llama 3.2 1B n’est pas inclus dans l’archive : il est téléchargé depuis les serveurs du moteur au premier lancement et conservé dans le stockage local du navigateur (environ 1 Go d’espace requis).

## Installation

1. Extrayez `NitroAI-offline-chat.zip`.
2. Ouvrez un terminal dans le dossier extrait.
3. Lancez `python -m http.server 8000`.
4. Ouvrez `http://localhost:8000` dans Google Chrome à jour. N’ouvrez pas `index.html` directement : WebGPU peut être bloqué hors d’un contexte sécurisé.
5. Cliquez sur **Télécharger / charger le modèle Llama**. La première utilisation nécessite une connexion et peut prendre du temps.

Une fois le modèle chargé, les réponses sont générées localement. Les messages et l’historique restent dans le stockage du navigateur et ne sont pas transmis à NitroAI. Utilisez le même navigateur et la même adresse locale pour retrouver le modèle et l’historique. Effacer les données du site supprime ces données locales.

### Dépannage WebGPU

Si Chrome indique que WebGPU ou une carte graphique compatible est introuvable, ouvrez **Paramètres > Système**, activez **Utiliser l’accélération graphique si disponible**, puis redémarrez Chrome. Vérifiez également que le pilote graphique est à jour. La disponibilité dépend de la carte graphique et du système, pas seulement de la version de Chrome.

Cette version autonome ne fournit ni connexion, ni synchronisation, ni mémoire ou documents du compte NitroAI. Le modèle 1B est plus compact que Llama 3.3 utilisé par le chat en ligne. Les performances dépendent du navigateur, du support WebGPU et de la mémoire disponible.
