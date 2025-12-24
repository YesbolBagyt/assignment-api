const express = require("express");
const path = require("path");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// test
app.get("/api/test", (req, res) => {
  res.json({ message: "Server is working!" });
});

// RANDOM USER
app.get("/api/user", async (req, res) => {
  try {
    const response = await axios.get("https://randomuser.me/api/");
    const user = response.data.results[0];

    const cleanedUser = {
      firstName: user.name.first,
      lastName: user.name.last,
      gender: user.gender,
      age: user.dob.age,
      dob: user.dob.date,
      city: user.location.city,
      country: user.location.country,
      address: `${user.location.street.name} ${user.location.street.number}`,
      picture: user.picture.large
    };

    res.json(cleanedUser);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

// COUNTRY INFO
app.get("/api/country/:countryName", async (req, res) => {
  try {
    const countryName = req.params.countryName;

    const response = await axios.get(
      `https://restcountries.com/v3.1/name/${countryName}`
    );

    const country = response.data[0];

    const cleanedCountry = {
      name: country.name.common,
      capital: country.capital ? country.capital[0] : "N/A",
      languages: country.languages
        ? Object.values(country.languages).join(", ")
        : "N/A",
      currency: country.currencies
        ? Object.keys(country.currencies)[0]
        : "N/A",
      flag: country.flags.svg
    };

    res.json(cleanedCountry);
  } catch (error) {
    res.status(500).json({ error: "Country not found" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
