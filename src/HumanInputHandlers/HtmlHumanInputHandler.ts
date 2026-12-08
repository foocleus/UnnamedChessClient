import type { HtmlAttributes } from "csstype";
import type Core from "../Core";
import type IHumanInputHandler from "./IHumanInputHandler";
import type GridTableBoardRenderer from "../BoardRenderers/GridTableBoardRenderer";
import type Piece from "../Utils/Piece";

export default class HtmlHumanInputHandler implements IHumanInputHandler
{
    private isWhite: boolean;
    private isPlayerTurn: boolean;
    private core: Core;
    private boardRenderer: GridTableBoardRenderer;
    private playerPieces: Map<string, Piece>;
    private highlightedCells: string[] = [];
    private lastSelected: string = "";

    constructor(isWhite: boolean, core: Core, boardRenderer: GridTableBoardRenderer)
    {
        this.isWhite = isWhite;
        this.isPlayerTurn = isWhite;
        this.core = core;
        this.boardRenderer = boardRenderer;
        this.playerPieces = isWhite ? this.core.WhitePieces : this.core.BlackPieces;
        this.SetControls(isWhite);
    }


    private setListenerForCells(cells: string[], add: boolean, handler: EventListener)
    {
        cells.forEach((cellId) =>
        {
            let cell = document.getElementById(cellId)!;

            if (add)
                cell.addEventListener("click", handler);
            else
                cell.removeEventListener("click", handler);
        });
    }

    private SetControls(enable: boolean): void
    {
        if (!enable)
        {
            this.setListenerForCells(Array.from(this.playerPieces.keys()), false, this.HandleSelection)
        }
        else
        {
            this.playerPieces = this.isWhite ? this.core.WhitePieces : this.core.BlackPieces;
            this.setListenerForCells(Array.from(this.playerPieces.keys()), true, this.HandleSelection);
        }
    }


    SwitchControls()
    {
        if (this.isPlayerTurn)
            this.SetControls(false);
        else
            this.SetControls(true);

        this.isPlayerTurn = !this.isPlayerTurn;
    }

    HandleSelection = (ev: Event): void =>
    {
        let selectedCell = (ev.currentTarget as HTMLElement)!;

        if (this.lastSelected == selectedCell.id)
        {
            this.boardRenderer.UnhighlightCells(this.highlightedCells);
            this.setListenerForCells(this.highlightedCells, false, this.HandleMove);

            this.lastSelected = "";

            return;
        }

        this.highlightedCells = this.core.GetValidMovesFor(selectedCell.id)
        this.setListenerForCells(this.highlightedCells, true, this.HandleMove);
        this.boardRenderer.HighlightCells(this.highlightedCells);

        this.lastSelected = selectedCell.id;
    }

    HandleMove = (): void =>
    {
        this.boardRenderer.UnhighlightCells(this.highlightedCells);

        this.setListenerForCells(this.highlightedCells, false, this.HandleMove);
        this.core.MakeMove();
        // this.SwitchControls();

        throw new Error("Method not implemented.");
    }

    Dispose()
    {
        this.setListenerForCells(this.highlightedCells, false, this.HandleMove);
        this.setListenerForCells(Array.from(this.playerPieces.keys()), false, this.HandleSelection);
    }
}