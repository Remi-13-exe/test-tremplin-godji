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

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="contact-container">
      <h2>CONTACTEZ L’AGENCE</h2>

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

        {/* MESSAGE (À GAUCHE DANS LA MAQUETTE) */}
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

        {/* DISPONIBILITÉS (À DROITE DANS LA MAQUETTE) */}
        <div className="section">
          <h3>DISPONIBILITÉS POUR UNE VISITE</h3>

          <div className="dispo-group">
            <select value={dispo.jour} onChange={(e) => setDispo({ ...dispo, jour: e.target.value })}>
              <option>Lundi</option>
              <option>Mardi</option>
              <option>Mercredi</option>
            </select>

            <select value={dispo.heure} onChange={(e) => setDispo({ ...dispo, heure: e.target.value })}>
              <option>7h</option>
              <option>8h</option>
              <option>9h</option>
            </select>

            <select value={dispo.minute} onChange={(e) => setDispo({ ...dispo, minute: e.target.value })}>
              <option>0m</option>
              <option>15m</option>
              <option>30m</option>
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
