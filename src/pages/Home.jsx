import ContactForm from "../components/ContactForm";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="overlay">
        
        

        {/* AFFICHAGE DU FORMULAIRE */}
        <ContactForm />
      </div>
    </div>
  );
}
