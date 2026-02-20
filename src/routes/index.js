const express = require("express");
const router = express.Router();

// Import route modules here
const teamsRoutes = require("./teams.routes");
// const matchesRoutes = require('./matches.routes');

// Use route modules
router.use("/teams", teamsRoutes);
// router.use('/matches', matchesRoutes);

// API info endpoint
router.get("/", (req, res) => {
  res.json({
    message: "Football Stats API v1",
    endpoints: {
      teams: "/api/v1/teams",
      matches: "/api/v1/matches",
      // Add more endpoints as you create them
    },
  });
});

module.exports = router;
