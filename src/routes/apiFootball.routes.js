const express = require("express");
const router = express.Router();
const apiFootballController = require("../controllers/apiFootball.controller");
const asyncHandler = require("../middlewares/asyncHandler");

/**
 * @route   GET /api/v1/football/barcelona/last-match
 * @desc    Obtener el último partido del Barcelona con estadísticas completas
 * @access  Public
 */
router.get(
  "/barcelona/last-match",
  asyncHandler(apiFootballController.getBarcelonaLastMatch)
);

/**
 * @route   GET /api/v1/football/players/lamine-yamal
 * @desc    Obtener estadísticas de Lamine Yamal
 * @query   season - Temporada (año, ej: 2024)
 * @access  Public
 */
router.get(
  "/players/lamine-yamal",
  asyncHandler(apiFootballController.getLamineYamalStats)
);

/**
 * TODO: Rutas futuras para implementar
 *
 * - GET /api/v1/football/teams/:teamName/matches?limit=20
 *   Obtener últimos N partidos de un equipo
 *
 * - GET /api/v1/football/teams/:teamName/statistics
 *   Obtener estadísticas agregadas de múltiples partidos
 *
 * - GET /api/v1/football/players/:playerName/statistics
 *   Obtener estadísticas de cualquier jugador
 *
 * - GET /api/v1/football/matches/:matchId
 *   Obtener detalles de un partido específico
 */

module.exports = router;
