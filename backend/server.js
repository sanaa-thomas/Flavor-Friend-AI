// Load environment variables
require("dotenv").config();


// Import packages
const express = require("express");
const cors = require("cors");


// Create app
const app = express();


// Middleware

// Allows frontend requests
app.use(cors());


// Allows JSON data
app.use(express.json());



// Test route
app.get("/", (req, res) => {

    res.send(
        "Flavor Friend AI backend is running!"
    );

});



// Use environment port
const PORT = process.env.PORT || 5000;



// Start server
app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});