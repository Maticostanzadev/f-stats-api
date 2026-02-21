const apiFootballService = require("../services/apiFootball.service");
const { ApiResponse } = require("../utils");

class ApiFootballController {
  /**
   * Obtener el último partido del Barcelona con estadísticas
   * GET /api/v1/football/barcelona/last-match
   */
  async getBarcelonaLastMatch(req, res) {
    const data = await apiFootballService.getLastMatchWithStats("Barcelona");

    // Extraer estadísticas relevantes
    const homeStats = data.statistics[0]?.statistics || [];
    const awayStats = data.statistics[1]?.statistics || [];

    const formattedResponse = {
      team: {
        id: data.team.id,
        name: data.team.name,
        logo: data.team.logo,
      },
      match: {
        id: data.match.fixture.id,
        date: data.match.fixture.date,
        venue: data.match.fixture.venue,
        status: data.match.fixture.status,
        teams: {
          home: data.match.teams.home,
          away: data.match.teams.away,
        },
        goals: data.match.goals,
        score: data.match.score,
      },
      statistics: {
        home: this.formatStatistics(homeStats),
        away: this.formatStatistics(awayStats),
      },
    };

    ApiResponse.success(
      res,
      formattedResponse,
      "Último partido del Barcelona obtenido exitosamente"
    );
  }

  /**
   * Obtener estadísticas de Lamine Yamal
   * GET /api/v1/football/players/lamine-yamal
   */
  async getLamineYamalStats(req, res) {
    const season = req.query.season || new Date().getFullYear();

    // Primero buscar al jugador
    const playerSearch = await apiFootballService.searchPlayer("Lamine Yamal");
    const playerId = playerSearch.player.id;

    // Luego obtener sus estadísticas
    const playerStats = await apiFootballService.getPlayerStatistics(
      playerId,
      season
    );

    // Formatear la respuesta con las estadísticas más relevantes
    const statistics = playerStats.statistics[0]; // Primera liga/competición

    const formattedResponse = {
      player: {
        id: playerStats.player.id,
        name: playerStats.player.name,
        firstname: playerStats.player.firstname,
        lastname: playerStats.player.lastname,
        age: playerStats.player.age,
        photo: playerStats.player.photo,
      },
      team: statistics.team,
      season: season,
      league: statistics.league,
      statistics: {
        appearances: statistics.games.appearances,
        minutes: statistics.games.minutes,
        position: statistics.games.position,
        rating: statistics.games.rating,
        goals: {
          total: statistics.goals.total,
          assists: statistics.goals.assists,
          saves: statistics.goals.saves,
        },
        shots: {
          total: statistics.shots.total,
          on: statistics.shots.on, // Remates al arco
        },
        passes: {
          total: statistics.passes.total,
          key: statistics.passes.key,
          accuracy: statistics.passes.accuracy,
        },
        tackles: {
          total: statistics.tackles.total,
          blocks: statistics.tackles.blocks,
          interceptions: statistics.tackles.interceptions,
        },
        duels: {
          total: statistics.duels.total,
          won: statistics.duels.won,
        },
        dribbles: {
          attempts: statistics.dribbles.attempts,
          success: statistics.dribbles.success,
          past: statistics.dribbles.past,
        },
        fouls: {
          drawn: statistics.fouls.drawn, // Faltas recibidas
          committed: statistics.fouls.committed, // Faltas cometidas
        },
        cards: {
          yellow: statistics.cards.yellow,
          red: statistics.cards.red,
        },
        penalty: {
          won: statistics.penalty.won,
          committed: statistics.penalty.commited,
          scored: statistics.penalty.scored,
          missed: statistics.penalty.missed,
          saved: statistics.penalty.saved,
        },
      },
    };

    ApiResponse.success(
      res,
      formattedResponse,
      `Estadísticas de ${playerStats.player.name} obtenidas exitosamente`
    );
  }

  /**
   * Helper para formatear estadísticas del partido
   */
  formatStatistics(stats) {
    const findStat = (type) => {
      const stat = stats.find((s) => s.type === type);
      return stat ? stat.value : null;
    };

    return {
      shotsOnGoal: findStat("Shots on Goal"),
      shotsTotal: findStat("Total Shots"),
      corners: findStat("Corner Kicks"),
      offsides: findStat("Offsides"),
      fouls: findStat("Fouls"),
      yellowCards: findStat("Yellow Cards"),
      redCards: findStat("Red Cards"),
      goalkeeperSaves: findStat("Goalkeeper Saves"),
      possession: findStat("Ball Possession"),
      passesTotal: findStat("Total passes"),
      passesAccuracy: findStat("Passes accurate"),
    };
  }
}

module.exports = new ApiFootballController();
