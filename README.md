# FamilyFlow V1 — application familiale locale

FamilyFlow est un prototype Next.js destiné à devenir une application Android **offline-first**. La version Android embarque les fichiers HTML, CSS et JavaScript dans l'APK : elle ne charge pas un site distant et ne nécessite ni Vercel, ni nom de domaine, ni variable `FAMILYFLOW_APP_URL`.

## Fonctionnement prévu

- **Priorité hors ligne :** l'application doit rester utilisable sans connexion.
- **Données locales :** les données personnelles sont destinées à être stockées sur l'appareil.
- **Synchronisation facultative :** elle sera ajoutée séparément, sur activation explicite, avec une solution choisie et maîtrisée par la famille.
- **Pas de transfert automatique vers Supabase :** les clients Supabase ont été retirés des dépendances de l'application Android locale. Le schéma SQL historique est conservé comme référence, mais n'est pas utilisé par cette version.

> État actuel : le dépôt reste un prototype d'interface. Le build Android autonome et la première fondation de stockage local sont les étapes de cette branche ; tous les modules affichés (planning, repas, maison, courses, routines) ne sont pas encore des fonctions CRUD complètes.

## Développement

Prérequis : Node.js 22+, Java 21 et Android SDK pour compiler Android.

```bash
npm install
npm run dev
```

## Générer l'APK Android localement

```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

L'APK de test est générée dans `android/app/build/outputs/apk/debug/app-debug.apk`.

## Génération automatique sur GitHub

1. Ouvrir **Actions → Build Android APK**.
2. Cliquer sur **Run workflow**.
3. Télécharger l'artefact `familyflow-android-offline` lorsque le job est terminé.

Aucune variable GitHub, URL publique ou hébergement web n'est nécessaire. L'artefact est une APK **debug** destinée aux tests ; une clé de signature dédiée sera nécessaire pour une distribution de production ou Google Play.

## Données et confidentialité

Les données locales d'une application Android restent sur l'appareil et dans le stockage privé de l'application. Désinstaller l'application peut supprimer ces données : une fonction d'export/sauvegarde devra être ajoutée avant un usage familial réel. La synchronisation entre téléphones n'est pas incluse dans cette première étape.

## Supabase historique

Le fichier `supabase/schema.sql` est conservé à titre d'historique pour une éventuelle synchronisation auto-hébergée. Aucune connexion Supabase n'est requise pour compiler ou utiliser l'APK locale.
