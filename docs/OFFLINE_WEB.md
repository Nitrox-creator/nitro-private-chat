# Installer NitroAI en mode hors ligne (Web)

## Chrome, Edge ou navigateur compatible PWA

1. Ouvrez https://nitro-private-chat.lovable.app une fois avec une connexion Internet.
2. Attendez que la page soit entièrement chargée.
3. Ouvrez le menu du navigateur.
4. Choisissez « Installer NitroAI », « Ajouter à l’écran d’accueil » ou l’option équivalente.
5. Ouvrez ensuite NitroAI depuis le menu Applications ou depuis l’icône installée.

Le navigateur conserve les fichiers nécessaires pendant que l’application a déjà été ouverte en ligne.

## Archive disponible dans la release

`NitroAI-offline-web.zip` contient les ressources publiques de l’application. Les fonctions de connexion, Supabase, l’historique privé et le modèle en ligne nécessitent toujours Internet.

Pour discuter sans envoyer de messages à un service distant, téléchargez plutôt `NitroAI-offline-chat.zip` dans les [releases](https://github.com/Nitrox-creator/nitro-private-chat/releases/latest). Cette application locale télécharge Llama 3.2 1B lors de sa première utilisation et le conserve dans le stockage du navigateur. Voir le `README.txt` dans l’archive.

Pour une installation fiable, utilisez surtout le bouton de navigateur « Installer l’application » depuis l’URL publique. Cette méthode installe aussi le service worker hors ligne.

## Mise hors ligne

La première visite doit être réalisée en ligne. Après installation, rouvrez l’application une fois pour enregistrer les ressources. Elle pourra ensuite afficher l’interface en cas de coupure réseau.

Le chat en temps réel, l’authentification et les réponses IA ne peuvent pas fonctionner sans une connexion vers les services distants.
