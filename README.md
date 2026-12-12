# Nitro Private Chat

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://nitro-private-chat.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/bc511ab4-647b-4e59-a5a3-4e2e528eeb60).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Releases hors ligne

Chaque tag `v*` publie automatiquement :

- **Windows** : installeur NSIS et version portable
- **macOS** : DMG et archive ZIP
- **Android** : APK de release non signé
- **iOS** : IPA non signé
- **Web** : archive PWA pour installation hors ligne

Les builds mobiles utilisent l’application publiée comme WebView. Les builds macOS/Windows utilisent la même application publiée dans un wrapper Electron. Une connexion reste nécessaire pour les fonctions Supabase et les modèles IA distants.

## Utiliser la version Web hors ligne

Ouvrez https://nitro-private-chat.lovable.app une fois avec Internet, puis utilisez « Installer l’application » dans le menu Chrome/Edge ou « Ajouter à l’écran d’accueil » sur mobile. La PWA doit être ouverte une fois avant de couper la connexion.
