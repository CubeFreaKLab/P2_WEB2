import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import GymLeaders from "./components/GymLeaders";
import PokemonFeatures from "./components/PokemonFeatures";
import Footer from "./components/Footer";
import Fondo from "./assets/Fondo.png";

function App() {
    const bgImagen = {
        backgroundImage: `url(${Fondo})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "bottom",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
    };

    return (
        <div style={bgImagen} className="min-h-screen">
            <Navbar />
            <div className="relative z-10">
                <Hero />
                <PokemonFeatures />
                <GymLeaders />
            </div>
            <Footer />
            
            {/* Overlay simple para mejor legibilidad */}
            <div className="fixed inset-0 bg-black bg-opacity-30 pointer-events-none z-0"></div>
        </div>
    );
}

export default App;
