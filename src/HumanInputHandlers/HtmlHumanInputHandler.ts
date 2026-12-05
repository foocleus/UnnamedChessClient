import type { HtmlAttributes } from "csstype";
import type Core from "../Core";
import type IHumanInputHandler from "./IHumanInputHandler";
import type GridTableBoardRenderer from "../BoardRenderers/GridTableBoardRenderer";
import type Piece from "../Utils/Piece";

export default class HtmlHumanInputHandler implements IHumanInputHandler
{
    private isWhite: boolean;
    private isPlayerTurn: boolean;
    private currentGame: Core;
    private boardRenderer: GridTableBoardRenderer;
    //TODO: Array of img to unsubscribe when switching controls
    private playerPieces: Map<string, Piece>;

    constructor(isWhite: boolean, game: Core, boardRenderer_: GridTableBoardRenderer)
    {
        this.isWhite = isWhite;
        this.isPlayerTurn = isWhite;
        this.currentGame = game;
        this.boardRenderer = boardRenderer_;
        this.playerPieces = isWhite ? this.currentGame.WhitePieces : this.currentGame.BlackPieces;
        this.SwitchControls(true);

        console.log(this.boardRenderer)

        setTimeout(() => { console.log(this.boardRenderer) }, 5000);
    }

    SwitchControls(isInitialTurn: boolean | undefined): void
    {
        if (this.isPlayerTurn)
        {
            this.playerPieces.forEach((v, k) =>
            {
                let cellImg: HTMLImageElement = document.querySelector(`#${k} > .piece-image`)!;
                cellImg.removeEventListener("click", this.HandleSelection);
            });
        }
        else
        {
            this.playerPieces = this.isWhite ? this.currentGame.WhitePieces : this.currentGame.BlackPieces;
            this.playerPieces.forEach((v, k) =>
            {
                let cellImg: HTMLImageElement = document.querySelector(`#${k} > .piece-image`)!;
                cellImg.addEventListener("click", this.HandleSelection.bind(this));
            });
        }

        if (isInitialTurn != true) this.isPlayerTurn = !this.isPlayerTurn;
    }

    HandleSelection(ev: Event): void
    {
        console.log(this.boardRenderer)
        this.boardRenderer.ShowValidMovesFor((ev.currentTarget as HTMLElement).parentElement!.id);
    }

    HandleMove(): void
    {
        throw new Error("Method not implemented.");
    }
}