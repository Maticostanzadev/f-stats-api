const axios = require("axios");
const { Logger } = require("../utils");

class ApiFootballService {
  constructor() {
    this.client = axios.create({
      baseURL: "https://api-football-v1.p.rapidapi.com/v3",
      headers: {
        "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
        "X-RapidAPI-Host":
          process.env.RAPIDAPI_HOST || "api-football-v1.p.rapidapi.com",
      },
      timeout: 10000,
    });

    // Interceptor para logging
    this.client.interceptors.request.use(
      (config) => {
        Logger.info(
          `API-FOOTBALL Request: ${config.method.toUpperCase()} ${config.url}`
        );
        return config;
      },
      (error) => {
        Logger.error("API-FOOTBALL Request Error:", error);
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => {
        Logger.info(
          `API-FOOTBALL Response: ${response.status} - ${response.config.url}`
        );
        return response;
      },
      (error) => {
        Logger.error(
          "API-FOOTBALL Response Error:",
          error.response?.data || error.message
        );
        return Promise.reject(error);
      }
    );
  }

  /**
   * Buscar equipo por nombre
   * @param {string} teamName - Nombre del equipo
   * @returns {Promise<Object>} Datos del equipo
   */
  async searchTeam(teamName) {
    try {
      const response = await this.client.get("/teams", {
        params: {
          search: teamName,
        },
      });

      if (response.data.response.length === 0) {
        throw new Error(`No se encontró el equipo: ${teamName}`);
      }

      return response.data.response[0]; // Retorna el primer resultado
    } catch (error) {
      Logger.error(`Error buscando equipo ${teamName}:`, error);
      throw error;
    }
  }

  /**
   * Obtener el último partido de un equipo
   * @param {number} teamId - ID del equipo
   * @param {number} limit - Cantidad de partidos (default: 1)
   * @returns {Promise<Array>} Lista de partidos
   */
  async getLastMatchesByTeam(teamId, limit = 1) {
    try {
      const response = await this.client.get("/fixtures", {
        params: {
          team: teamId,
          last: limit,
          status: "FT", // Solo partidos finalizados
        },
      });

      return response.data.response;
    } catch (error) {
      Logger.error(
        `Error obteniendo últimos partidos del equipo ${teamId}:`,
        error
      );
      throw error;
    }
  }

  /**
   * Obtener estadísticas detalladas de un partido
   * @param {number} fixtureId - ID del partido
   * @returns {Promise<Object>} Estadísticas del partido
   */
  async getMatchStatistics(fixtureId) {
    try {
      const response = await this.client.get("/fixtures/statistics", {
        params: {
          fixture: fixtureId,
        },
      });

      return response.data.response;
    } catch (error) {
      Logger.error(
        `Error obteniendo estadísticas del partido ${fixtureId}:`,
        error
      );
      throw error;
    }
  }

  /**
   * Buscar jugador por nombre
   * @param {string} playerName - Nombre del jugador
   * @param {number} teamId - ID del equipo (opcional, para filtrar)
   * @returns {Promise<Object>} Datos del jugador
   */
  async searchPlayer(playerName, teamId = null) {
    try {
      const params = {
        search: playerName,
      };

      if (teamId) {
        params.team = teamId;
      }

      const response = await this.client.get("/players", {
        params,
      });

      if (response.data.response.length === 0) {
        throw new Error(`No se encontró el jugador: ${playerName}`);
      }

      return response.data.response[0]; // Retorna el primer resultado
    } catch (error) {
      Logger.error(`Error buscando jugador ${playerName}:`, error);
      throw error;
    }
  }

  /**
   * Obtener estadísticas de un jugador en la temporada actual
   * @param {number} playerId - ID del jugador
   * @param {number} season - Temporada (año, ej: 2024)
   * @returns {Promise<Object>} Estadísticas del jugador
   */
  async getPlayerStatistics(playerId, season = new Date().getFullYear()) {
    try {
      const response = await this.client.get("/players", {
        params: {
          id: playerId,
          season: season,
        },
      });

      if (response.data.response.length === 0) {
        throw new Error(
          `No se encontraron estadísticas para el jugador ${playerId} en la temporada ${season}`
        );
      }

      return response.data.response[0];
    } catch (error) {
      Logger.error(
        `Error obteniendo estadísticas del jugador ${playerId}:`,
        error
      );
      throw error;
    }
  }

  /**
   * Obtener información completa del último partido de un equipo con estadísticas
   * @param {string} teamName - Nombre del equipo
   * @returns {Promise<Object>} Partido completo con estadísticas
   */
  async getLastMatchWithStats(teamName) {
    try {
      // 1. Buscar el equipo
      const team = await this.searchTeam(teamName);
      const teamId = team.team.id;

      // 2. Obtener el último partido
      const matches = await this.getLastMatchesByTeam(teamId, 1);
      if (matches.length === 0) {
        throw new Error(`No se encontraron partidos para ${teamName}`);
      }

      const lastMatch = matches[0];
      const fixtureId = lastMatch.fixture.id;

      // 3. Obtener estadísticas del partido
      const statistics = await this.getMatchStatistics(fixtureId);

      return {
        team: team.team,
        match: lastMatch,
        statistics: statistics,
      };
    } catch (error) {
      Logger.error(
        `Error obteniendo último partido con estadísticas de ${teamName}:`,
        error
      );
      throw error;
    }
  }
}

module.exports = new ApiFootballService();
