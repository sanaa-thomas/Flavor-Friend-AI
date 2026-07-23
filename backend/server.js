// Load environment variables
require("dotenv").config();


// Import packages
const express = require("express");
const cors = require("cors");

const { GoogleGenAI } = require("@google/genai");


// Create Express app
const app = express();


// Middleware

// Allows frontend to communicate with backend
app.use(cors());


// Allows JSON requests
app.use(express.json());



// Connect to Gemini API
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});



// Test route

app.get("/", (req, res) => {

    res.send(
        "Flavor Friend AI backend is running!"
    );

});



// Generate recipe route

app.post("/generate-recipe", async (req, res) => {


    try {


        // Get ingredients from user request

        const ingredients =
            req.body.ingredients;

        // Empty list error handling
        if (!ingredients) {

            return res.status(400).json({

                error:
                "Please provide ingredients"

            });

        }



        // Create AI prompt

        const prompt = `

You are Flavor Friend AI, a helpful cooking assistant.

Create a recipe using these ingredients:

${ingredients}


Please include:

1. Recipe name
2. Ingredients list
3. Cooking time
4. Step-by-step instructions
5. Cooking tips

Make the recipe realistic and easy to follow.

`;



    // Send prompt to Gemini

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
    });


    const recipe = response.text;



        // Send response back

        res.json({

            recipe: recipe

        });



    } catch(error) {


        console.error(
            "Gemini Error:",
            error
        );


        res.status(500).json({

            error:
            "Failed to generate recipe"

        });


    }


});



// Start server

const PORT =
    process.env.PORT || 5000;


app.listen(PORT, () => {

    console.log(
        `Flavor Friend AI running on port ${PORT}`
    );

});

