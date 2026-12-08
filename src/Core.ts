import type IBoardRenderer from "./BoardRenderers/IBoardRenderer.js";
import Piece from './Utils/Piece.js'
import startingStates from "./Utils/StartingState.js"

export default class Core 
{
    private boardState: Map<string, Piece>;
    private whitePieces: Map<string, Piece>;
    private blackPieces: Map<string, Piece>;

    // private
    // private board: IBoardRenderer;

    constructor()
    {
        // this.board = board;
        this.boardState = new Map(startingStates.boardState);
        this.whitePieces = new Map(startingStates.whitePieces);
        this.blackPieces = new Map(startingStates.blackPieces);
        this.ResetBoard();
    }

    get Board(): Map<string, Piece>
    {
        return this.boardState;
    }
    get WhitePieces(): Map<string, Piece>
    {
        return this.whitePieces;
    }
    get BlackPieces(): Map<string, Piece>
    {
        return this.blackPieces;
    }

    ResetBoard()
    {
    }

    MakeMove()
    {

    }

    GetValidMovesFor(cell: string): string[]
    {
        // TODO: Implement valid move logic
        return ["e4", "d4", "c4"];
    }
}