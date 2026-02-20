const { ApiResponse, HTTP_STATUS } = require("../utils");
const TeamService = require("../services/teams.service");

/**
 * Controller for Teams endpoints
 * Handles HTTP requests and responses
 */
class TeamController {
  /**
   * Get all teams
   */
  static async getAll(req, res) {
    const filters = {
      page: req.query.page,
      limit: req.query.limit,
      search: req.query.search,
    };

    const result = await TeamService.getAllTeams(filters);

    if (filters.page || filters.limit) {
      ApiResponse.paginated(
        res,
        result.teams,
        result.pagination,
        "Teams retrieved successfully",
      );
    } else {
      ApiResponse.success(res, result.teams, "Teams retrieved successfully");
    }
  }

  /**
   * Get team by ID
   */
  static async getById(req, res) {
    const { id } = req.params;
    const team = await TeamService.getTeamById(id);
    ApiResponse.success(res, team, "Team retrieved successfully");
  }

  /**
   * Create new team
   */
  static async create(req, res) {
    const teamData = req.body;
    const team = await TeamService.createTeam(teamData);
    ApiResponse.created(res, team, "Team created successfully");
  }

  /**
   * Update team
   */
  static async update(req, res) {
    const { id } = req.params;
    const teamData = req.body;
    const team = await TeamService.updateTeam(id, teamData);
    ApiResponse.success(res, team, "Team updated successfully");
  }

  /**
   * Delete team
   */
  static async delete(req, res) {
    const { id } = req.params;
    await TeamService.deleteTeam(id);
    ApiResponse.success(res, null, "Team deleted successfully");
  }
}

module.exports = TeamController;
