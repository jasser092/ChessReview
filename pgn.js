import { Chess } from 'chess.js';

export const pgnParser = {
  parsePGN(pgnText) {
    try {
      const chess = new Chess();
      const result = chess.loadPgn(pgnText);
      
      if (!result) {
        throw new Error('PGN غير صالح');
      }

      // استخراج النقلات
      const moves = chess.history({ verbose: true });
      
      return {
        success: true,
        moves: moves,
        headers: chess.header(),
        result: chess.header()['Result'] || '*'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
};