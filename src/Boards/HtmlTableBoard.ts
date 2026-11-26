import type ITheme from "../Themes/ITheme.js";
import Piece from "../Utils/Piece.js";
import type IBoard from "./IBoard.js"

export default class HtmlTableBoard implements IBoard
{
    private _boardElement: HTMLElement;
    private _theme: ITheme;
    // public get boardElement(): HTMLElement
    // {
    //     return this._boardElement;
    // }
    // public set boardElement(v: HTMLElement)
    // {
    //     this._boardElement = v;
    // }



    constructor(boardContainer: HTMLElement, theme: ITheme)
    {
        this._theme = theme;

        this._boardElement = document.createElement("table");
        this._boardElement.id = "board";
        boardContainer.append(this._boardElement);

        this.BuildBoard();
    }

    RenderState(boardState: Map<string, Piece>): void
    {
        boardState.forEach((v, k) =>
        {
            let cellImg: HTMLImageElement = document.querySelector(`#${k} > .piece-image`)!;

            switch (v)
            {
                case Piece.WhitePawn: cellImg.src = this._theme.piecesDirectory + "wP.svg"; break;
                case Piece.WhiteKnight: cellImg.src = this._theme.piecesDirectory + "wN.svg"; break;
                case Piece.WhiteBishop: cellImg.src = this._theme.piecesDirectory + "wB.svg"; break;
                case Piece.WhiteRook: cellImg.src = this._theme.piecesDirectory + "wR.svg"; break;
                case Piece.WhiteQueen: cellImg.src = this._theme.piecesDirectory + "wQ.svg"; break;
                case Piece.WhiteKing: cellImg.src = this._theme.piecesDirectory + "wK.svg"; break;

                case Piece.BlackPawn: cellImg.src = this._theme.piecesDirectory + "bP.svg"; break;
                case Piece.BlackKnight: cellImg.src = this._theme.piecesDirectory + "bN.svg"; break;
                case Piece.BlackBishop: cellImg.src = this._theme.piecesDirectory + "bB.svg"; break;
                case Piece.BlackRook: cellImg.src = this._theme.piecesDirectory + "bR.svg"; break;
                case Piece.BlackQueen: cellImg.src = this._theme.piecesDirectory + "bQ.svg"; break;
                case Piece.BlackKing: cellImg.src = this._theme.piecesDirectory + "bK.svg"; break;

                // case default:
            }
        });
    }

    BuildBoard(): void 
    {
        //TODO: Queue update and push afterwards using DocumentFragment

        for (let y = 8; y > 0; y--)
        {
            let boardRow: HTMLElement = document.createElement("tr");
            boardRow.id = String(y);

            for (let x = 0; x < 8; x++)
            {
                let boardCell: HTMLElement = document.createElement("td");
                boardCell.id = String.fromCharCode(97 + x) + boardRow.id;
                // console.log(`${x} + (${y} % 2) % 2 == 0  ${x + (y % 2)}`)
                boardCell.className = (x + y % 2) % 2 == 0 ? "black-cell" : "white-cell";

                let img: HTMLImageElement = document.createElement("img");
                img.className = "piece-image";

                //TODO: Delete this
                // img.src = "../../static/defaultTheme/bP.svg";

                boardCell.append(img);
                boardRow.append(boardCell);
            }

            this._boardElement.append(boardRow);
        }
    }
}