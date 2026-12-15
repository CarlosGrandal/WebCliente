import type { Game, GameProposal } from "@/types/game";

export interface GamesApiResponse {
  juegos: Game[];
  total: number;
  notaValoracion: string;
}

export interface GameApiResponse {
  juego: Game;
}

export interface ProposalApiResponse {
  propuesta: GameProposal;
  aviso: string;
}

export type ApiErrorCode =
  | "INVALID_JSON"
  | "INVALID_PROPOSAL"
  | "DUPLICATE_PROPOSAL"
  | "GAME_NOT_FOUND";

export interface ApiErrorResponse {
  error: {
    code: ApiErrorCode;
    message: string;
    fields?: Record<string, string>;
  };
}
