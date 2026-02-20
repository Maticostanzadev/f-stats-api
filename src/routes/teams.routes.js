const express = require("express");
const router = express.Router();
const asyncHandler = require("../middlewares/asyncHandler");
const TeamController = require("../controllers/teams.controller");

// GET /api/v1/teams
router.get("/", asyncHandler(TeamController.getAll));

// GET /api/v1/teams/:id
router.get("/:id", asyncHandler(TeamController.getById));

// POST /api/v1/teams
router.post("/", asyncHandler(TeamController.create));

// PUT /api/v1/teams/:id
router.put("/:id", asyncHandler(TeamController.update));

// DELETE /api/v1/teams/:id
router.delete("/:id", asyncHandler(TeamController.delete));

module.exports = router;
