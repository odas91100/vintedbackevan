const express = require("express");
const cors = require("cors");
const axios = require("axios");
const app = express();
require("dotenv").config();

const PORT = process.env.PORT;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;
const UPSTREAM = process.env.UPSTREAM;

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

app.get("/", (req, res) => {
  try {
    return res.status(200).json("Bienvenue sur Vinted");
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

app.get("/offers", async (req, res) => {
  try {
    const { data } = await axios.get(`${UPSTREAM}/offers`, {
      params: req.query,
    });
    res.json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});
app.get("/offer/:id", async (req, res) => {
  try {
    const { data } = await axios.get(`${UPSTREAM}/offer/${req.params.id}`);
    res.json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});
app.all(/.*/, (req, res) => {
  return res.status(404).json("Not found");
});

app.listen(PORT, () => {
  console.log("Server started");
});
