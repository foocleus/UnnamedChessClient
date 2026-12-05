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
    private lastSelected: string = "";

    constructor(isWhite: boolean, game: Core, boardRenderer_: GridTableBoardRenderer)
    {
        this.isWhite = isWhite;
        this.isPlayerTurn = isWhite;
        this.currentGame = game;
        this.boardRenderer = boardRenderer_;
        this.playerPieces = isWhite ? this.currentGame.WhitePieces : this.currentGame.BlackPieces;
        this.SetControls(isWhite);
    }

    private SetControls(enable: boolean): void
    {
        if (!enable)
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
    }

    SwitchControls()
    {
        if (this.isPlayerTurn)
        {
            this.SetControls(false);
        }
        else
        {
            this.SetControls(true);
        }

        this.isPlayerTurn = !this.isPlayerTurn;
    }

    HandleSelection(ev: Event): void
    {
        let selectedCell = (ev.currentTarget as HTMLElement).parentElement!;

        if (this.lastSelected == selectedCell.id)
        {
            this.boardRenderer.UnhighlightCells();
            this.lastSelected = "";
            return;
        }

        this.boardRenderer.ShowValidMovesFor(selectedCell.id);
        this.lastSelected = selectedCell.id;
    }

    HandleMove(): void
    {
        throw new Error("Method not implemented.");
    }
}