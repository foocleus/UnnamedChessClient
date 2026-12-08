import type Core from "../Core.js";
import type ITheme from "../Themes/ITheme.js";
import Piece from "../Utils/Piece.js";
import type IBoardRenderer from "./IBoardRenderer.js"

export default class GridTableBoardRenderer implements IBoardRenderer
{
    private boardElement: HTMLDivElement;
    private theme: ITheme;
    private core: Core;
    private highlightedCells: Set<string> = new Set();
    // public get boardElement(): HTMLElement
    // {
    //     return this.boardElement;
    // }
    // public set boardElement(v: HTMLElement)
    // {
    //     this.boardElement = v;
    // }



    constructor(core: Core, boardContainer: HTMLElement, theme: ITheme)
    {
        this.theme = theme;
        this.core = core;

        this.boardElement = document.createElement("div");
        this.boardElement.id = "board";
        boardContainer.append(this.boardElement);

        this.BuildBoard();
    }

    RenderState(boardState: Map<string, Piece>): void
    {
        boardState.forEach((v, k) =>
        {
            let cellImg: HTMLImageElement = document.querySelector(`#${k} > .piece-image`)!;

            switch (v)
            {
                case Piece.WhitePawn: cellImg.src = this.theme.piecesDirectory + "wP.svg"; break;
                case Piece.WhiteKnight: cellImg.src = this.theme.piecesDirectory + "wN.svg"; break;
                case Piece.WhiteBishop: cellImg.src = this.theme.piecesDirectory + "wB.svg"; break;
                case Piece.WhiteRook: cellImg.src = this.theme.piecesDirectory + "wR.svg"; break;
                case Piece.WhiteQueen: cellImg.src = this.theme.piecesDirectory + "wQ.svg"; break;
                case Piece.WhiteKing: cellImg.src = this.theme.piecesDirectory + "wK.svg"; break;

                case Piece.BlackPawn: cellImg.src = this.theme.piecesDirectory + "bP.svg"; break;
                case Piece.BlackKnight: cellImg.src = this.theme.piecesDirectory + "bN.svg"; break;
                case Piece.BlackBishop: cellImg.src = this.theme.piecesDirectory + "bB.svg"; break;
                case Piece.BlackRook: cellImg.src = this.theme.piecesDirectory + "bR.svg"; break;
                case Piece.BlackQueen: cellImg.src = this.theme.piecesDirectory + "bQ.svg"; break;
                case Piece.BlackKing: cellImg.src = this.theme.piecesDirectory + "bK.svg"; break;

                case Piece.None: cellImg.removeAttribute("src"); break;
            }
        });
    }

    BuildBoard(): void 
    {
        //TODO: Queue update and push afterwards using DocumentFragment

        for (let y = 8; y > 0; y--)
        {
            for (let x = 0; x < 8; x++)
            {
                const boardCell = document.createElement("div");
                boardCell.className = `cell ${(x + y % 2) % 2 === 1 ? "black-cell" : "white-cell"}`;

                boardCell.id = String.fromCharCode(97 + x) + y;

                const img = document.createElement("img");
                img.className = "piece-image";

                // TODO: Delete this
                // img.src = "../../static/defaultTheme/bP.svg";

                boardCell.append(img);

                this.boardElement.append(boardCell);
            }
        }
    }

    // ShowValidMovesFor(cell: string): string[]
    // {
    //     this.highlightedCells.forEach(cellId =>
    //     {
    //         document.getElementById(cellId)?.classList.remove("highlighted");
    //     });

    //     const validMoves: string[] = this.core.GetValidMovesFor(cell);
    //     this.HighlightCells(validMoves);
    //     return validMoves;
    // }

    HighlightCells(cells: string[]): void
    {
        cells.forEach(cellId =>
        {
            const cell = document.getElementById(cellId);
            if (cell)
            {
                cell.classList.add("highlighted");
            }
        });
    }

    UnhighlightCells(cells: string[]): void
    {
        // if (cells === undefined)
        // {
        //     const cells = document.querySelectorAll(".cell");
        //     cells.forEach(cell =>
        //     {
        //         cell.classList.remove("highlighted");
        //     });
        //     return;
        // }

        cells.forEach(cellId =>
        {
            const cell = document.getElementById(cellId);
            if (cell)
            {
                cell.classList.remove("highlighted");
            }
        });
    }
}