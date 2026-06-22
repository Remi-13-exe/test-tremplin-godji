# 📋 Formulaire de Contact - Agence Immobilière

## 👤 À propos de moi

**Nom / Prénom :** Godji Remi

**Niveau d'étude / Formation :** Titre RNCP Développement Web (niveau 5/Bac+2)

**Durée de stage souhaitée :** 2 semaines à 6 mois

**Liens :**
- [GitHub](https://github.com/Remi-13-exe)
- [Portfolio](https://remi-13-exe.github.io/Mon-port-folio-react-vite/)
- [LinkedIn](https://www.linkedin.com/in/godji-remi/)

---

## 📸 Captures d'écran

### Page principale du formulaire de contact

![alt text](<Capture d'écran 2026-06-21 172257.png>)
### Vue responsive mobile
![alt text](<Capture d'écran 2026-06-22 105205.png>)





---

## 🛠️ Stack technique & choix

### Framework principal

| Outil | Version | Raison du choix |
|-------|---------|-----------------|
| **React** | 18.x | J'ai choisi React car je le maîtrise mieux que Next.js. La gestion d'état avec les Hooks (useState) est intuitive et me permet d'être plus productif sur ce type de projet. |

### Librairies et outils

| Outil | Utilisation | Justification |
|-------|-------------|---------------|
| **React Hooks (useState)** | Gestion d'état | Permet de gérer facilement les données du formulaire (coordonnées, message, disponibilités) sans avoir besoin de Redux pour un projet de cette taille. |
| **JSON Server** | Mock API | Simule une API REST pour stocker les messages. Très pratique pour le développement, permet de persister les données sans avoir à configurer un vrai backend. |
| **Fetch API** | Requêtes HTTP | Native en JavaScript, permet d'envoyer les données du formulaire vers le serveur de manière asynchrone avec async/await. |
| **CSS pur (sans framework)** | Styles et responsive | J'ai fait le choix du CSS pur pour garder un contrôle total sur le design et l'accessibilité, sans dépendre d'un framework UI. |

---

## 🚀 Lancement du projet

### Prérequis

- Node.js (version 14 ou supérieure)
- npm ou yarn

### Installation

1. **Cloner le projet**

```bash
git clone https://github.com/Remi-13-exe/nom-du-projet.git
cd nom-du-projet
Installer les dépendances

bash
npm install
Lancer le backend (JSON Server)

bash
npm run server
# ou
json-server --watch db.json --port 3001
Le serveur sera disponible sur http://localhost:3001

Lancer le frontend (React)

bash
npm start
# ou
npm run dev
L'application sera disponible sur http://localhost:3000

Tester le formulaire

Remplir les champs du formulaire

Ajouter des disponibilités

Cliquer sur "ENVOYER"

Vérifier que les données apparaissent dans db.json



❓ Questions
Avez-vous trouvé l'exercice facile ou difficile ? Qu'est-ce qui vous a posé problème ?
Je n'ai pas trouvé l'exercice difficile, mais il m'a demandé pas mal de temps, surtout sur certains aspects :

Gestion des disponibilités : La logique d'ajout dynamique des créneaux horaires a demandé du temps pour bien comprendre comment maintenir l'état du formulaire à jour tout en gérant les sélecteurs indépendants.

Communication avec l'API : La configuration de JSON Server et la gestion des erreurs avec fetch ont nécessité une attention particulière pour s'assurer que les données étaient bien envoyées et reçues.

Responsive design : C'est la partie qui m'a pris le plus de temps. Adapter le formulaire pour qu'il soit utilisable sur mobile (de 320px à 768px) est un vrai travail de précision qui demande beaucoup de tests et d'ajustements.

Avez-vous appris de nouveaux outils pour répondre à l'exercice ? Si oui, lesquels ?
Oui, j'ai découvert plusieurs outils :

JSON Server : J'ai appris à l'utiliser pour simuler une API REST. C'est un outil très pratique qui permet de développer rapidement sans avoir à configurer un backend complet.

Gestion des formulaires contrôlés avec React : La manipulation des useState pour gérer chaque champ du formulaire et la mise à jour dynamique des disponibilités m'a permis d'approfondir ma compréhension des Hooks React.

Rendu conditionnel : L'affichage des messages de statut (envoi en cours, succès, erreur) en fonction de l'état a été une bonne pratique pour le feedback utilisateur.

Quelle est la place du développement web dans votre cursus de formation ?
Le développement web est au cœur de ma formation RNCP Développement Web. Nous abordons :

Frontend : React, HTML5, CSS3, JavaScript ES6+

Backend : Node.js, Express, bases de données (SQL, MongoDB)

Outils : Git, GitHub, npm, méthodologies agiles

Ce projet m'a permis de mettre en pratique les compétences acquises en React et de les combiner avec des outils de mock API, ce qui correspond parfaitement à la réalité du développement web en entreprise.

Avez-vous utilisé un LLM ? Si oui, comment intégrez vous les LLM à chaque étape de votre workflow ?
Oui, j'ai utilisé un LLM tout au long du développement du projet :

Étape 1 - Analyse et conception :

Le LLM m'a aidé à décomposer les fonctionnalités du formulaire

Conseils sur l'architecture des composants React

Étape 2 - Développement :

Génération de code pour les parties répétitives (structure du formulaire)

Correction rapide des bugs (ex: gestion des événements onChange)

Optimisation du code avec des suggestions de refactorisation

Étape 3 - Documentation :

Rédaction des commentaires détaillés dans le code

Structuration du README.md selon les consignes

Explications claires des choix techniques

Étape 4 - Tests et débogage :

Identification rapide des erreurs (ex: problèmes CORS)

Suggestions pour les tests de validation des formulaires

Conseils pour l'amélioration du responsive design

Conclusion : Le LLM a été un assistant précieux pour accélérer le développement, clarifier les concepts et produire une documentation professionnelle. Il ne remplace pas la réflexion personnelle mais la complète efficacement.

🎯 Fonctionnalités
✅ Formulaire de contact complet avec :

Sélection de civilité

Champs nom, prénom, email, téléphone

Choix du type de message (3 options)

Zone de texte pour le message

Ajout dynamique de disponibilités

Envoi à l'API avec JSON Server

✅ Interface responsive (en partie) :

Desktop (1024px+)

Tablette (768px - 1024px)

Mobile (320px - 768px) - à améliorer

✅ Feedback utilisateur :

Messages de statut (envoi, succès, erreur)

Design épuré et moderne

🔮 Améliorations possibles
Responsive design : Peaufiner l'affichage sur mobile pour une meilleure expérience utilisateur

Ajout de validation des champs (email, téléphone)

Bouton de suppression des disponibilités

Réinitialisation automatique du formulaire après envoi

Animations CSS pour les transitions

Intégration d'un vrai backend (Node.js/Express + MongoDB)

Tests unitaires avec Jest

