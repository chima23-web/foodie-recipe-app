import { useState} from "react";
function Features({ meals, loading, hasSearched, onSelectMeal }) {
    const categories = [
                    "All",
                    "Beef",
                    "Breakfast",
                    "Chicken",
                    "Dessert",
                    "Miscellaneous",
                    "Seafood",
                    "Side",
                    "Vegetarian"
                ];
                const [activeCategory, setActiveCategory] = useState("All");
                const FilteredMeals = activeCategory === "All" ? meals : meals.filter((meal) => meal.strCategory?.toLowerCase() === activeCategory.toLowerCase());
    return (
        <main className="main">
            <section className="feature-cards-section" id="recipes">
                <span></span>

                <h2>Popular Recipes</h2>

                <p>
                    Discover some of our most loved recipes, fetched from FOODIE.
                </p>
                {loading && <p>Loading recipes...</p>}
                {!loading && hasSearched && meals.length === 0 && (
                    <p>No recipes found. Try another meal!</p>
                )}
                
                <div className="filter-buttons">
                    {categories.map((category) => (
                        <button key={category}
                            onClick={() => setActiveCategory(category)}
                            className={activeCategory === category ? "active" : ""}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="recipe-container">
                    {!loading && FilteredMeals.map((meal) => (
                        <div className="recipe-card" key={meal.idMeal}>
                            <img
                                src={meal.strMealThumb}
                                alt={meal.strMeal}
                                onClick={() => {
                                    console.log(meal);
                                    onSelectMeal(meal);
                                }}
                                style={{ cursor: "pointer" }}
                            />

                            <h3>{meal.strMeal}</h3>

                            <p>{meal.strCategory}</p>
                        </div>
                    ))}
                </div>

            </section>
        </main>
    );
}

export default Features;