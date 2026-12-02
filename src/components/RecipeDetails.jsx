function RecipeDetails({ meal, onClose }) {

    const ingredients = Array.from({ length: 20 }, (_, index) => {
        const ingredient = meal[`strIngredient${index + 1}`];
        const measure = meal[`strMeasure${index + 1}`];

        if (ingredient && ingredient.trim()) {
            return {
                ingredient,
                measure
            };
        }

        return null;
    }).filter(Boolean);

    return (
        <div className="recipe-modal">

            <div className="recipe-details">

                <button onClick={onClose} className="close-btn">
                    &times;
                </button>

                <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                />

                <h2>{meal.strMeal}</h2>

                <p>Category: {meal.strCategory}</p>

                <p>Cuisine: {meal.strArea}</p>

                <h3>Ingredients</h3>

                <ul>
                    {ingredients.map((item, index) => (
                        <li key={index}>
                            {item.measure} {item.ingredient}
                        </li>
                    ))}
                </ul>

                <h3>Cooking Instructions</h3>

                <p>{meal.strInstructions}</p>

            </div>

        </div>
    );
}

export default RecipeDetails;