require('dotenv').config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors()); // enable CORS

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;

app.get("/weather", async (req, res) => {
    const { lat, lon } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: "Please provide lat and lon" });

    try {
        const response = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
            params: { lat, lon, appid: API_KEY, units: "metric" }
        });
        res.json(response.data);
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: "Error fetching weather data" });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
