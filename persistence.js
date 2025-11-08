import AsyncStorage from '@react-native-async-storage/async-storage';

const GAMES_KEY = '@chess_games';

export const persistence = {
  // حفظ جميع المباريات
  async saveGames(games) {
    try {
      await AsyncStorage.setItem(GAMES_KEY, JSON.stringify(games));
      return true;
    } catch (error) {
      console.error('Error saving games:', error);
      return false;
    }
  },

  // تحميل جميع المباريات
  async loadGames() {
    try {
      const gamesJson = await AsyncStorage.getItem(GAMES_KEY);
      return gamesJson ? JSON.parse(gamesJson) : [];
    } catch (error) {
      console.error('Error loading games:', error);
      return [];
    }
  },

  // إضافة مباراة جديدة
  async addGame(newGame) {
    const games = await this.loadGames();
    games.push(newGame);
    return await this.saveGames(games);
  },

  // حذف مباراة
  async deleteGame(gameId) {
    const games = await this.loadGames();
    const filteredGames = games.filter(game => game.id !== gameId);
    return await this.saveGames(filteredGames);
  }
};