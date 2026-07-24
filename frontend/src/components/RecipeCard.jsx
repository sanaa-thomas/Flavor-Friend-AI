import "../styles/RecipeCard.css";

function RecipeCard() {

    return (

        <div className="recipe-card">

            <button className="generate-button">

                Generate Recipe

            </button>

            <div className="recipe-placeholder">

                <h2>Your recipe will appear here!</h2>

                <p>
                    Add your ingredients above and click
                    <strong> Generate Recipe </strong>
                    to create a delicious meal.
                </p>

            </div>

        </div>

    );

}

export default RecipeCard;