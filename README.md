# FamilyFlow — application familiale offline-first

FamilyFlow est une application familiale Android construite avec Next.js et Capacitor. L'APK embarque l'interface : l'organisation familiale de base fonctionne sans site distant ni hébergement web.

## Fonctionnalités présentes

- Tableau de bord familial.
- Agenda local et tâches partagées sur l'appareil.
- Modules repas, courses, maison et routines.
- Budget, inventaire avec seuils d'alerte, membres du foyer.
- Export et restauration d'une sauvegarde JSON.
- Assistant IA Gemini en ligne, facultatif.
- Générateur de menus halal sur 7 jours avec budget, nombre de personnes, allergies et préférences.

## Hors ligne et synchronisation

- L'application et les données locales restent utilisables sans connexion.
- Les données sont stockées dans le navigateur embarqué sur l'appareil.
- La synchronisation entre appareils n'est pas activée et ne transfère rien automatiquement.
- L'assistant Gemini nécessite Internet ; sans connexion, les autres modules locaux restent accessibles.

## Activer l'assistant Gemini

1. Créer une clé API dans [Google AI Studio](https://aistudio.google.com/apikey).
2. Ouvrir FamilyFlow et coller la clé dans le champ **Clé API Gemini**.
3. Utiliser la conversation ou le bouton **Générer mon menu halal**.

Le modèle configuré est `gemini-3.8-flash`. L'offre gratuite de l'API est soumise à des quotas, variables selon le projet et susceptibles d'évoluer. Une limite atteinte (HTTP 429) impose d'attendre le renouvellement du quota ou de consulter les limites dans AI Studio ; FamilyFlow n'active pas de facturation.

**Sécurité de la clé :** elle est saisie par l'utilisateur, gardée en mémoire pendant l'utilisation et n'est ni enregistrée dans le stockage local ni intégrée au dépôt ou à l'APK. Une clé utilisée depuis une application cliente peut néanmoins être observée sur l'appareil ou dans les outils de développement. Utiliser une clé dédiée, la restreindre à l'API Gemini et ne pas la partager. Pour une application distribuée à plusieurs foyers, remplacer cet appel direct par un backend sécurisé qui conserve la clé côté serveur.

**Données envoyées à Gemini :** seuls les messages et demandes explicitement envoyés à l'assistant sont transmis à Google. Les dépenses, membres, stocks, événements et autres données locales ne sont pas joints automatiquement. Ne pas saisir d'informations sensibles dans les prompts.

## Règles des menus halal

L'assistant est guidé pour exclure le porc et ses dérivés ainsi que l'alcool et les ingrédients alcoolisés. Toute viande ou volaille doit être explicitement certifiée halal ; les ingrédients ambigus (gélatine, bouillons, sauces, additifs, fromages) doivent être vérifiés. Les réponses d'une IA ne remplacent pas la lecture des étiquettes ni la vérification des certifications.

## Développement

Prérequis : Node.js 22+, Java 21 et Android SDK.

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

L'APK debug est générée dans `android/app/build/outputs/apk/debug/app-debug.apk`.

## Génération automatique sur GitHub

Ouvrir **Actions → Build Android APK**, lancer **Run workflow**, puis télécharger l'artefact `familyflow-android-offline` lorsque le job est terminé. L'artefact debug sert aux tests ; une clé de signature dédiée est nécessaire pour une distribution de production ou Google Play.

## Historique Supabase

Les anciens fichiers Supabase sont conservés pour une éventuelle synchronisation future. Ils ne sont pas nécessaires pour compiler ou utiliser la version locale.
