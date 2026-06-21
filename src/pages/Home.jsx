import ContactForm from "../components/ContactForm";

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
