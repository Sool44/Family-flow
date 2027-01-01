# FamilyFlow V1 — base de départ

Application Next.js (App Router) avec une première interface responsive, un manifeste PWA et une base SQL Supabase initiale.

## Inclus
- Tableau de bord en français, design doux et responsive.
- Rubriques : planning, repas, maison, courses, routines enfants, équilibre.
- Manifeste PWA et icône pour l'installation sur téléphone.
- Clients Supabase navigateur/serveur.
- Schéma SQL initial avec RLS (politiques d'accès par foyer).

## Pas encore activé
Cette livraison est un **prototype de départ**, pas une application en production :
- Connexion réelle et invitation du second parent à brancher.
- Création initiale du foyer et rattachement sécurisé des deux comptes.
- Écrans fonctionnels CRUD pour les modules.
- Assistant IA et notifications push.
- Tests de sécurité, sauvegardes et déploiement sur votre domaine.

## Prérequis
- Node.js 22 ou supérieur. Le projet utilise Next.js 15.5.31, version corrigée dans la mise à jour de sécurité publiée en décembre 2026.
- Un projet Supabase créé dans la région Paris (`eu-west-3`), si cette région est disponible au moment de la création.
- Un hébergeur compatible Next.js et HTTPS.

## Démarrage local
```bash
npm install
cp .env.example .env.local
# Renseigner les variables Supabase dans .env.local
npm run dev
```
Ouvrir http://localhost:3000.

## Supabase
1. Créer le projet Supabase et conserver la région choisie.
2. Copier l'URL du projet et la clé anon/publishable dans `.env.local`.
3. Exécuter `supabase/schema.sql` dans le SQL Editor.
4. Créer les deux comptes parents via Supabase Auth.
5. Relier les deux `user_id` à la même ligne `family_members` en suivant les instructions d'administration sécurisée.

**Ne jamais utiliser la clé `service_role` dans le navigateur, ni la publier dans Git.** La création du foyer et l'association des comptes doivent être effectuées par une procédure serveur contrôlée avant d'ouvrir l'application à des données réelles.

## Installation sur téléphone
Une fois déployée en HTTPS, ouvrir le site sur le téléphone et choisir « Ajouter à l'écran d'accueil » (iOS Safari) ou « Installer l'application » (Android/Chrome). Les notifications push ne sont pas encore implémentées dans ce prototype.

## Domaine existant
Le domaine sera relié chez le fournisseur d'hébergement après déploiement. Ne partagez jamais les identifiants du registrar ou les secrets d'accès dans le dépôt.
