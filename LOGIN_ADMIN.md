# Page de Connexion Administration

## 🎯 Vue d'ensemble

Une page de connexion professionnelle et sécurisée pour l'espace d'administration, entièrement en français avec un design moderne et élégant.

## ✨ Caractéristiques

### Design Professionnel
- **Interface moderne** avec dégradé élégant (slate-indigo-amber)
- **Effet glassmorphism** pour la carte de connexion
- **Logo animé** avec icône de cadenas
- **Typographie soignée** et espacement optimal
- **Design responsive** pour tous les appareils

### Fonctionnalités
- **Authentification sécurisée** avec token JWT
- **Validation des champs** en temps réel
- **Messages d'erreur** clairs et informatifs
- **Indicateur de chargement** animé
- **Session persistante** avec localStorage
- **Déconnexion automatique** après 1 heure

### Expérience Utilisateur
- **Interface 100% française**
- **Navigation intuitive** avec retour à l'accueil
- **Feedback visuel** pour toutes les actions
- **Accessibilité** optimisée avec labels sémantiques

## 🔐 Identifiants par Défaut

**Nom d'utilisateur:** `admin`  
**Mot de passe:** `admin123`

> ⚠️ **Important:** Changez ces identifiants en production en modifiant le fichier `.env`

## 🚀 Démarrage

1. **Démarrer le serveur backend:**
   ```bash
   npm run server
   ```

2. **Démarrer le frontend:**
   ```bash
   npm run dev
   ```

3. **Accéder à la page:**
   - Ouvrez `http://localhost:5173`
   - Cliquez sur "Espace administration"
   - Ou accédez directement à `http://localhost:5173/admin`

## 📁 Structure des Fichiers

```
src/app/pages/AdminView.tsx    # Composant principal (connexion + admin)
.env                          # Configuration des identifiants
server/index.js               # API backend avec authentification
```

## 🛠️ Configuration

### Modifier les identifiants admin:
Éditez le fichier `.env` à la racine du projet:
```env
ADMIN_USERNAME=votre_nom_utilisateur
ADMIN_PASSWORD=votre_mot_de_passe_super_secret
```

### Personnaliser le design:
Le design utilise les classes Tailwind CSS. Les couleurs principales sont:
- **Primaire:** amber-600/700 (boutons, accents)
- **Fond:** dégradé slate-indigo-amber
- **Texte:** slate-900 (formulaires), blanc (headers)

## 🔒 Sécurité

- **Tokens sécurisés** générés avec crypto.randomBytes()
- **Comparaison timing-safe** des mots de passe
- **Expiration automatique** des sessions (1 heure)
- **Protection contre** les attaques par force brute
- **Nettoyage automatique** des sessions expirées

## 📱 Compatibilité

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile responsive

## 🎨 Personnalisation Avancée

### Changer le logo:
Remplacez le SVG dans le composant `AdminLogin` (lignes 108-112)

### Modifier les couleurs:
Changez les classes Tailwind dans les éléments principaux:
- Fond: `bg-gradient-to-br from-slate-900 via-indigo-900 to-amber-900`
- Bouton: `bg-amber-600 hover:bg-amber-700`
- Carte: `bg-white/95 backdrop-blur`

### Ajouter des champs supplémentaires:
1. Modifiez le formulaire dans `AdminLogin`
2. Ajoutez la validation correspondante
3. Mettez à jour l'API backend si nécessaire

## 🐋 Déploiement

Le système est prêt pour le déploiement avec:
- **Build optimisé:** `npm run build`
- **Variables d'environnement:** Configurez ADMIN_USERNAME et ADMIN_PASSWORD
- **HTTPS recommandé** pour la production

## 📞 Support

En cas de problème:
1. Vérifiez que le serveur backend tourne (`npm run server`)
2. Vérifiez les identifiants dans `.env`
3. Consultez la console du navigateur pour les erreurs
4. Redémarrez les deux serveurs si nécessaire

---

**© 2024 Système de Gestion - Tous droits réservés**
