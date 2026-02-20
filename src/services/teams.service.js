const { Team } = require("../../models");
const { AppError, HTTP_STATUS } = require("../utils");

/**
 * Business logic for Teams
 * This is where you put complex queries, data manipulation, etc.
 */
class TeamService {
  /**
   * Get all teams with optional filters
   */
  static async getAllTeams(filters = {}) {
    const { page = 1, limit = 10, search } = filters;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where.name = { [require("sequelize").Op.iLike]: `%${search}%` };
    }

    const { count, rows } = await Team.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["createdAt", "DESC"]],
    });

    return {
      teams: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
      },
    };
  }

  /**
   * Get team by ID
   */
  static async getTeamById(id) {
    const team = await Team.findByPk(id);

    if (!team) {
      throw new AppError("Team not found", HTTP_STATUS.NOT_FOUND);
    }

    return team;
  }

  /**
   * Create new team
   */
  static async createTeam(teamData) {
    const team = await Team.create(teamData);
    return team;
  }

  /**
   * Update team
   */
  static async updateTeam(id, teamData) {
    const team = await this.getTeamById(id);
    await team.update(teamData);
    return team;
  }

  /**
   * Delete team
   */
  static async deleteTeam(id) {
    const team = await this.getTeamById(id);
    await team.destroy();
    return true;
  }
}

module.exports = TeamService;
