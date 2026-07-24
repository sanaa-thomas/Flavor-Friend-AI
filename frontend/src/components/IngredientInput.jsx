import { useState } from "react";
import "../styles/IngredientInput.css";

function IngredientInput() {

    // Start with three empty ingredient boxes
    const [ingredients, setIngredients] = useState([
        "",
        "",
        ""
    ]);

    // Update an ingredient
    const handleChange = (index, value) => {

        const updatedIngredients = [...ingredients];

        updatedIngredients[index] = value;

        setIngredients(updatedIngredients);

    };

    // Add another ingredient box
    const addIngredient = () => {

        setIngredients([
            ...ingredients,
            ""
        ]);

    };

    return (

        <div className="ingredient-card">

            <h2>Ingredients</h2>

            {ingredients.map((ingredient, index) => (

                <input

                    key={index}

                    type="text"

                    placeholder="Enter ingredient..."

                    value={ingredient}

                    onChange={(e) =>
                        handleChange(index, e.target.value)
                    }

                />

            ))}

            <button
                className="add-button"
                onClick={addIngredient}
            >

                + Add Ingredient

            </button>

        </div>

    );

}

export default IngredientInput;