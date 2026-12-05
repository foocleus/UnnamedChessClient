import type Piece from "../Utils/Piece";

export default interface IBoardRenderer
{
    BuildBoard(): void;
    RenderState(boardState: Map<string, Piece>): void;
    // ShowValidMovesFor(cell: string): void;
    HighlightCells(cells: string[]): void;
    UnhighlightCells(cells: string[]): void;
}