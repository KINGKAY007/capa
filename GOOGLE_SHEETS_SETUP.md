# Connexion du formulaire à Google Sheets

## 1. Créer le Web App Google

1. Ouvrir [Google Apps Script](https://script.google.com/).
2. Créer un nouveau projet.
3. Coller tout le contenu de `google-apps-script.gs` dans le fichier `Code.gs`.
4. Cliquer sur **Enregistrer**.
5. Exécuter la fonction `setup` une première fois.
6. Autoriser le script avec le compte Google qui doit posséder le Google Sheet.
7. Dans les journaux d'exécution, copier l'URL du Google Sheet créé.

## 2. Déployer le Web App

1. Cliquer sur **Déployer** puis **Nouveau déploiement**.
2. Choisir le type **Application Web**.
3. Exécuter en tant que : **Moi**.
4. Accès : **Tout le monde**.
5. Cliquer sur **Déployer**.
6. Copier l'URL qui se termine par `/exec`.

## 3. Connecter le site

Dans `index.html`, remplacer :

```js
const APPS_SCRIPT_URL="COLLEZ_ICI_L_URL_DE_VOTRE_WEB_APP_GOOGLE_APPS_SCRIPT";
```

par l'URL `/exec` du Web App.

Après ça, chaque soumission du formulaire ajoutera une ligne dans l'onglet **Réponses** du Google Sheet.
