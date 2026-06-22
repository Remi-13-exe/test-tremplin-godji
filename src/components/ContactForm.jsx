import { useState } from "react";
import "./ContactForm.css";

/**
 * COMPOSANT PRINCIPAL - Formulaire de contact
 * Ce composant gère l'affichage et la logique du formulaire de contact
 * Il permet de saisir des coordonnées, un message et des disponibilités
 */
export default function ContactForm() {
  
  // ========================================
  // ÉTAT 1 : Données du formulaire
  // ========================================
  // formData : objet contenant toutes les valeurs saisies par l'utilisateur
  // setFormData : fonction pour mettre à jour ces valeurs
  const [formData, setFormData] = useState({
    civilite: "",        // Civilité : "Mme" ou "M" (boutons radio)
    nom: "",             // Nom de famille
    prenom: "",          // Prénom
    email: "",           // Adresse email
    telephone: "",       // Numéro de téléphone
    messageType: "",     // Type de message : "Demande de visite", "Être rappelé(e)", "Plus de photos"
    message: "",         // Texte du message saisi dans la zone de texte
    disponibilites: [],  // Tableau des créneaux horaires ajoutés par l'utilisateur
  });

  // ========================================
  // ÉTAT 2 : Disponibilité en cours de création
  // ========================================
  // dispo : contient les valeurs sélectionnées dans les 3 menus déroulants
  // setDispo : fonction pour mettre à jour ces valeurs
  const [dispo, setDispo] = useState({
    jour: "Lundi",      // Jour sélectionné par défaut
    heure: "9h",        // Heure sélectionnée par défaut
    minute: "45m",      // Minutes sélectionnées par défaut
  });

  // ========================================
  // ÉTAT 3 : Statut d'envoi du formulaire
  // ========================================
  // status : indique l'état de l'envoi ("", "sending", "success", "error")
  // setStatus : fonction pour modifier le statut
  const [status, setStatus] = useState("");

  // ========================================
  // FONCTION 1 : Gestion des changements de champs
  // ========================================
  // Cette fonction est appelée à chaque fois qu'un champ du formulaire est modifié
  // Elle met à jour l'état formData avec la nouvelle valeur
  const handleChange = (e) => {
    // e.target.name : le nom du champ (ex: "nom", "email")
    // e.target.value : la valeur saisie par l'utilisateur
    // {...formData} : on copie toutes les valeurs existantes
    // [e.target.name]: e.target.value : on met à jour uniquement le champ modifié
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ========================================
  // FONCTION 2 : Ajout d'une disponibilité
  // ========================================
  // Cette fonction ajoute le créneau sélectionné dans la liste des disponibilités
  const handleAddDispo = () => {
    // On construit la chaîne de caractères représentant le créneau
    // Exemple : "Lundi à 9h45m"
    const newDispo = `${dispo.jour} à ${dispo.heure}${dispo.minute}`;
    
    // On met à jour formData en ajoutant le nouveau créneau à la liste existante
    setFormData({
      ...formData, // On garde toutes les autres données inchangées
      disponibilites: [
        ...formData.disponibilites, // On copie la liste existante des disponibilités
        newDispo, // On ajoute le nouveau créneau à la fin de la liste
      ],
    });
  };

  // ========================================
  // FONCTION 3 : Envoi du formulaire
  // ========================================
  // Cette fonction est appelée lorsque l'utilisateur clique sur "ENVOYER"
  // Elle envoie les données vers l'API backend
  const handleSubmit = async (e) => {
    // e.preventDefault() : empêche le rechargement de la page
    // (comportement par défaut des formulaires HTML)
    e.preventDefault();

    // 🔥 On change le statut pour afficher "Envoi en cours..."
    setStatus("sending");

    // On prépare les données à envoyer au backend
    // Les noms des champs correspondent à ce qu'attend l'API
    const data = {
      civilite: formData.civilite,
      nom: formData.nom,
      prenom: formData.prenom,
      email: formData.email,
      telephone: formData.telephone,
      message_type: formData.messageType, // Renommé pour correspondre au backend
      message: formData.message,
      disponibilites: formData.disponibilites,
    };

    try {
      // Requête HTTP vers le backend (serveur Node.js)
      // fetch : fonction native pour faire des requêtes HTTP
      // http://localhost:3001/messages : URL du backend (port 3001)
      const response = await fetch("http://localhost:3001/messages", {
        method: "POST", // Méthode POST pour envoyer des données
        headers: {
          "Content-Type": "application/json", // On envoie du JSON
        },
        body: JSON.stringify(data), // On convertit les données en JSON
      });

      // Si la réponse n'est pas OK (status différent de 200-299)
      // On lance une erreur
      if (!response.ok) {
        throw new Error("Erreur lors de l'envoi");
      }

      // 🔥 Succès : on affiche le message de confirmation
      setStatus("success");
      
      // NOTE : On pourrait réinitialiser le formulaire ici
      // setFormData({ civilite: "", nom: "", ... })

    } catch (error) {
      // 🔥 Erreur : on affiche le message d'erreur
      setStatus("error");
    }
  };

  // ========================================
  // RENDU DE L'INTERFACE (JSX)
  // ========================================
  // Le JSX est une syntaxe qui ressemble à du HTML mais en JavaScript
  // Il permet de décrire l'interface utilisateur
  return (
    <div className="contact-container">
      
      {/* ===== TITRE DU FORMULAIRE ===== */}
      <h2>CONTACTEZ L’AGENCE</h2>

      {/* ===== AFFICHAGE DES MESSAGES DE STATUT ===== */}
      {/* Rendu conditionnel : on affiche le message seulement si le statut correspond */}
      
      {/* Message "Envoi en cours..." (couleur jaune) */}
      {status === "sending" && (
        <p style={{ color: "yellow", fontWeight: "bold" }}>Envoi en cours...</p>
      )}

      {/* Message "Message envoyé !" (couleur vert clair) */}
      {status === "success" && (
        <p style={{ color: "lightgreen", fontWeight: "bold" }}>Message envoyé avec succès !</p>
      )}

      {/* Message "Erreur" (couleur rouge) */}
      {status === "error" && (
        <p style={{ color: "red", fontWeight: "bold" }}>Erreur lors de l’envoi.</p>
      )}

      {/* ===== FORMULAIRE ===== */}
      {/* onSubmit : quand l'utilisateur soumet, on appelle handleSubmit */}
      <form onSubmit={handleSubmit}>

        {/* ========================================== */}
        {/* SECTION 1 : COORDONNÉES                    */}
        {/* ========================================== */}
        <div className="section">
          <h3>VOS COORDONNÉES</h3>

          {/* GROUPE RADIO : Civilité */}
          {/* name="civilite" : les deux boutons partagent le même nom */}
          {/* Ils s'excluent mutuellement : un seul peut être sélectionné */}
          <div className="radio-group">
            <label>
              <input type="radio" name="civilite" value="Mme" onChange={handleChange} /> Mme
            </label>
            <label>
              <input type="radio" name="civilite" value="M" onChange={handleChange} /> M
            </label>
          </div>

          {/* GROUPE : Nom et Prénom côte à côte */}
          {/* input-group : permet de mettre les deux champs sur la même ligne */}
          <div className="input-group">
            <input name="nom" placeholder="Nom" onChange={handleChange} />
            <input name="prenom" placeholder="Prénom" onChange={handleChange} />
          </div>

          {/* CHAMPS : Email et Téléphone */}
          {/* name correspond à la propriété dans formData */}
          {/* onChange={handleChange} : met à jour l'état à chaque frappe */}
          <input name="email" placeholder="Adresse mail" onChange={handleChange} />
          <input name="telephone" placeholder="Téléphone" onChange={handleChange} />
        </div>

        {/* ========================================== */}
        {/* SECTION 2 : MESSAGE                        */}
        {/* ========================================== */}
        <div className="section">
          <h3>VOTRE MESSAGE</h3>

          {/* GROUPE RADIO : Type de message */}
          {/* L'utilisateur peut choisir un type de demande */}
          <div className="radio-group">
            <label>
              <input type="radio" name="messageType" value="Demande de visite" onChange={handleChange} /> 
              Demande de visite
            </label>
            <label>
              <input type="radio" name="messageType" value="Être rappelé(e)" onChange={handleChange} /> 
              Être rappelé(e)
            </label>
            <label>
              <input type="radio" name="messageType" value="Plus de photos" onChange={handleChange} /> 
              Plus de photos
            </label>
          </div>

          {/* ZONE DE TEXTE : Message */}
          {/* textarea : permet de saisir un texte long */}
          <textarea name="message" placeholder="Votre message" onChange={handleChange} />
        </div>

        {/* ========================================== */}
        {/* SECTION 3 : DISPONIBILITÉS                 */}
        {/* ========================================== */}
        <div className="section">
          <h3>DISPONIBILITÉS POUR UNE VISITE</h3>

          {/* GROUPE : Sélecteurs de créneau */}
          <div className="dispo-group">
            
            {/* SELECT 1 : Jour */}
            {/* value={dispo.jour} : affiche la valeur actuelle */}
            {/* onChange : met à jour l'état dispo */}
            <select value={dispo.jour} onChange={(e) => setDispo({ ...dispo, jour: e.target.value })}>
              <option>Lundi</option>
              <option>Mardi</option>
              <option>Mercredi</option>
              <option>Jeudi</option>
              <option>Vendredi</option>
            </select>

            {/* SELECT 2 : Heure */}
            <select value={dispo.heure} onChange={(e) => setDispo({ ...dispo, heure: e.target.value })}>
              <option>7h</option>
              <option>8h</option>
              <option>9h</option>
              <option>10h</option>
              <option>11h</option>
              <option>12h</option>
            </select>

            {/* SELECT 3 : Minutes */}
            <select value={dispo.minute} onChange={(e) => setDispo({ ...dispo, minute: e.target.value })}>
              <option>0m</option>
              <option>15m</option>
              <option>30m</option>
              <option>45m</option>
            </select>

            {/* BOUTON : Ajouter la disponibilité */}
            {/* type="button" : n'envoie pas le formulaire */}
            {/* onClick={handleAddDispo} : ajoute le créneau à la liste */}
            <button type="button" onClick={handleAddDispo}>AJOUTER DISPO</button>
          </div>

          {/* AFFICHAGE : Liste des disponibilités ajoutées */}
          <div className="dispo-list">
            {formData.disponibilites.map((d, i) => (
              // Pour chaque disponibilité, on affiche un tag
              // key={i} : identifiant unique pour React (important pour les listes)
              // className="dispo-tag" : style CSS pour le tag
              <span key={i} className="dispo-tag">{d} ✕</span>
            ))}
          </div>
        </div>

        {/* ===== BOUTON D'ENVOI ===== */}
        {/* type="submit" : déclenche onSubmit du formulaire */}
        {/* className="submit-btn" : style CSS orange arrondi */}
        <button type="submit" className="submit-btn">ENVOYER</button>

      </form>
    </div>
  );
}

// ========================================
// FLUX DE DONNÉES RÉSUMÉ
// ========================================
// 1. L'utilisateur saisit des données dans les champs
// 2. onChange → handleChange → mise à jour de formData
// 3. L'utilisateur ajoute des disponibilités
// 4. OnClick → handleAddDispo → ajout à formData.disponibilites
// 5. L'utilisateur clique sur ENVOYER
// 6. onSubmit → handleSubmit
// 7. Envoi des données à http://localhost:3001/messages
// 8. Affichage du statut (envoi, succès, erreur)