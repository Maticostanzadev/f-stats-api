const express = require("express");
const router = express.Router();

// Import route modules here
const teamsRoutes = require("./teams.routes");
const apiFootballRoutes = require("./apiFootball.routes");

// Use route modules
router.use("/teams", teamsRoutes);
router.use("/football", apiFootballRoutes);

// API info endpoint
router.get("/", (req, res) => {
  res.json({
    message: "Football Stats API v1",
    endpoints: {
      teams: "/api/v1/teams",
      football: "/api/v1/football",
      barcelonaLastMatch: "/api/v1/football/barcelona/last-match",
      lamineYamal: "/api/v1/football/players/lamine-yamal",
    },
  });
});

module.exports = router;
