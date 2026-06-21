import { useState } from "react";
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    civilite: "",
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    messageType: "",
    message: "",
    disponibilites: [],
  });

  const [dispo, setDispo] = useState({
    jour: "Lundi",
    heure: "9h",
    minute: "45m",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddDispo = () => {
    setFormData({
      ...formData,
      disponibilites: [
        ...formData.disponibilites,
        `${dispo.jour} à ${dispo.heure}${dispo.minute}`,
      ],
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  setStatus("sending"); // 🔥 affiche "Envoi en cours..."

  const data = {
    civilite: formData.civilite,
    nom: formData.nom,
    prenom: formData.prenom,
    email: formData.email,
    telephone: formData.telephone,
    message_type: formData.messageType,
    message: formData.message,
    disponibilites: formData.disponibilites,
  };

  try {
    const response = await fetch("http://localhost:3001/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Erreur lors de l'envoi");
    }

    setStatus("success"); // 🔥 affiche "Message envoyé !"
  } catch (error) {
    setStatus("error"); // 🔥 affiche "Erreur"
  }
};


  return (
    <div className="contact-container">
      <h2>CONTACTEZ L’AGENCE</h2>
{status === "sending" && (
  <p style={{ color: "yellow", fontWeight: "bold" }}>Envoi en cours...</p>
)}

{status === "success" && (
  <p style={{ color: "lightgreen", fontWeight: "bold" }}>Message envoyé avec succès !</p>
)}

{status === "error" && (
  <p style={{ color: "red", fontWeight: "bold" }}>Erreur lors de l’envoi.</p>
)}

      <form onSubmit={handleSubmit}>
        {/* COORDONNÉES */}
        <div className="section">
          <h3>VOS COORDONNÉES</h3>

          <div className="radio-group">
            <label>
              <input type="radio" name="civilite" value="Mme" onChange={handleChange} /> Mme
            </label>
            <label>
              <input type="radio" name="civilite" value="M" onChange={handleChange} /> M
            </label>
          </div>

          <div className="input-group">
            <input name="nom" placeholder="Nom" onChange={handleChange} />
            <input name="prenom" placeholder="Prénom" onChange={handleChange} />
          </div>

          <input name="email" placeholder="Adresse mail" onChange={handleChange} />
          <input name="telephone" placeholder="Téléphone" onChange={handleChange} />
        </div>

        {/* MESSAGE */}
        <div className="section">
          <h3>VOTRE MESSAGE</h3>

          <div className="radio-group">
            <label>
              <input type="radio" name="messageType" value="Demande de visite" onChange={handleChange} /> Demande de visite
            </label>
            <label>
              <input type="radio" name="messageType" value="Être rappelé(e)" onChange={handleChange} /> Être rappelé(e)
            </label>
            <label>
              <input type="radio" name="messageType" value="Plus de photos" onChange={handleChange} /> Plus de photos
            </label>
          </div>

          <textarea name="message" placeholder="Votre message" onChange={handleChange} />
        </div>

        {/* DISPONIBILITÉS */}
        <div className="section">
          <h3>DISPONIBILITÉS POUR UNE VISITE</h3>

          <div className="dispo-group">
            <select value={dispo.jour} onChange={(e) => setDispo({ ...dispo, jour: e.target.value })}>
              <option>Lundi</option>
              <option>Mardi</option>
              <option>Mercredi</option>
              <option>Jeudi</option>
              <option>Vendredi</option>
            </select>

            <select value={dispo.heure} onChange={(e) => setDispo({ ...dispo, heure: e.target.value })}>
              <option>7h</option>
              <option>8h</option>
              <option>9h</option>
              <option>10h</option>
              <option>11h</option>
              <option>12h</option>
            </select>

            <select value={dispo.minute} onChange={(e) => setDispo({ ...dispo, minute: e.target.value })}>
              <option>0m</option>
              <option>15m</option>
              <option>30m</option>
              <option>45m</option>
            </select>

            <button type="button" onClick={handleAddDispo}>AJOUTER DISPO</button>
          </div>

          <div className="dispo-list">
            {formData.disponibilites.map((d, i) => (
              <span key={i} className="dispo-tag">{d} ✕</span>
            ))}
          </div>
        </div>

        <button type="submit" className="submit-btn">ENVOYER</button>
      </form>
    </div>
  );
}
