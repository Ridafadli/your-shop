 👉 https://github.com/Ridafadli/your-shop.git
 🛍️ YOUR SHOP

YOUR SHOP est une application web de e-commerce développée avec React.js.  
Elle permet d’afficher des produits classés par catégories, d’ajouter des articles au panier, et de gérer la quantité de chaque produit.  

Le projet est disponible sur GitHub :  
👉 [https://github.com/Ridafadli/your-shop.git] (https://github.com/Ridafadli/your-shop.git)

---

📑 Structure du projet

  🏠  Shop → Page d’accueil affichant tous les produits  
  🧩  Categories → Liste des catégories disponibles  
  🛒  Cart  → Panier contenant les produits ajoutés avec gestion de la quantité  
  💬  About  → Page de présentation du magasin  
  📞  Contact  → Page de contact  

---

 🧰 Technologies utilisées

| Technologie                                              | Rôle                                      |
|----------------------------------------------------------|-------------------------------------------|
| ⚛️ React.js                                              | Création de l’interface utilisateur       |
| 🧭 React Router DOM                                      | Gestion de la navigation entre les pages. |
| 🎨 CSS                                                   | Mise en forme et design                   |
| 💡 Phosphor-react                                         | Bibliothèque d’icônes                     |
| 🧱 Hooks personnalisés (useProducts)                     | Récupération dynamique des données        |

---

 ⚙️ Installation et exécution

1. Cloner le projet
   ```bash
   git clone https://github.com/Ridafadli/your-shop.git
   cd your-shop
Installer les dépendances
npm install
Lancer le projet
npm start
Ouvrir dans le navigateur
http://localhost:3000
📸 Pages de l’application
Page	Description
Shop	Affiche la liste complète des produits
Categories	Liste toutes les catégories du magasin
Categorie	Affiche les produits d’une catégorie spécifique
Cart	Panier dynamique avec boutons + / − pour la quantité
About	Présente le magasin YOUR SHOP
Contact	Contient les informations de contact


🧱 Arborescence du projet
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── ProductCart.jsx
│
├── pages/
│   ├── shop/
│   │   ├── Shop.jsx
│   │   └── Product.jsx
│   ├── cart/
│   │   ├── Cart.jsx
│   │   └── ProductCart.jsx
│   ├── categories/
│   │   ├── Categories.jsx
│   │   └── Categorie.jsx
│   ├── info/
│   │   ├── About.jsx
│   │   └── Contact.jsx
│
├── useProducts.js
├── App.jsx
└── index.js
💡 Fonctionnalités principales
✅ Affichage dynamique des produits et catégories
 ✅ Navigation fluide entre les pages
 ✅ Panier interactif avec gestion des quantités
 ✅ Interface simple et réactive
 ✅ Pages d’informations et de contact intégrées
🚀 Améliorations possibles
🧾 Système d’authentification (login / register)
💳 Intégration d’un système de paiement
🔍 Fonction de recherche de produits
🌙 Mode sombre (Dark Mode)
🧮 Calcul automatique du total du panier
👨‍💻 Auteur
Rida Fadli
 📧 Rida El Fadli 🌐 GitHub
© 2025 YOUR SHOP — Tous droits réservés.
