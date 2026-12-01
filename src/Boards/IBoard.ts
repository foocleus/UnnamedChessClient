import type Piece from "../Utils/Piece";

export default interface IBoard
{
    BuildBoard(): void;
    RenderState(boardState: Map<string, Piece>): void;
    // ShowValidMovesFor(): void;
    // HighlightCells(): void;
}