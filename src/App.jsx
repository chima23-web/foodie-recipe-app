
import { useEffect, useState } from "react";
import { getAllMeals, searchMeals } from "./services/mealApi";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import RecipeDetails from "./components/RecipeDetails";
import About from "./components/About";
import Contact from "./components/Contact";
function App() {
const [meals, setMeals] = useState([]); 
const [loading, setLoading] =
useState(true);
const [hasSearched, setHasSearched] =
useState(true);
const [selectedMeal,  setSelectedMeal] = useState(null);

    useEffect(() => {
    const fetchMeals = async () => {
        setLoading(true);

        const results = await getAllMeals();

        setMeals(results);
        setLoading(false);
    };

    fetchMeals();
}, []);
const handleSearch = async (searchTerm) => {
    setLoading(true);
    setHasSearched(false);
        const results = await searchMeals(searchTerm);
        setMeals(results);
        setLoading(false);
};
    return (
        <div>
            <Navbar />
            <Hero onSearch={handleSearch} />
            <Features meals={meals}
            loading={loading} 
            hasSearched={hasSearched}
            onSelectMeal={setSelectedMeal} />

            {selectedMeal && (
                <RecipeDetails meal={selectedMeal}
                onClose={() =>
                    setSelectedMeal(null)} />

            )}
            <About />
            <Contact />
        </div>
    );
} 
export default App;