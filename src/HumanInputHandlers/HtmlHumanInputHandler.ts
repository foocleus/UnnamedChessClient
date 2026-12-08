import type { HtmlAttributes } from "csstype";
import type Core from "../Core";
import type IHumanInputHandler from "./IHumanInputHandler";
import type GridTableBoardRenderer from "../BoardRenderers/GridTableBoardRenderer";
import Piece from "../Utils/Piece.js";
import GameEvent from "../Utils/Event.js";

export default class HtmlHumanInputHandler implements IHumanInputHandler
{
    readonly MoveMade = new GameEvent<string>();

    private isWhite: boolean;
    private core: Core;
    private boardRenderer: GridTableBoardRenderer;
    private playerPieces: Map<string, Piece>;
    private selectableCells: string[] = [];
    private highlightedCells: string[] = [];
    private lastSelected: string = "";

    constructor(isWhite: boolean, core: Core, boardRenderer: GridTableBoardRenderer)
    {
        this.isWhite = isWhite;
        this.core = core;
        this.boardRenderer = boardRenderer;
        this.playerPieces = isWhite ? this.core.WhitePieces : this.core.BlackPieces;
        this.SetControls(this.isPlayerTurn);
    }

    // Whose turn it is is owned by Core.
    private get isPlayerTurn(): boolean
    {
        return this.core.IsWhiteTurn === this.isWhite;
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
        this.setListenerForCells(this.selectableCells, false, this.HandleSelection);
        this.selectableCells = [];

        if (enable)
        {
            this.playerPieces = this.isWhite ? this.core.WhitePieces : this.core.BlackPieces;
            this.selectableCells = Array.from(this.playerPieces.keys());
            this.setListenerForCells(this.selectableCells, true, this.HandleSelection);
        }
    }

    private clearSelection(): void
    {
        this.boardRenderer.UnhighlightCells(this.highlightedCells);
        this.setListenerForCells(this.highlightedCells, false, this.HandleMove);

        this.highlightedCells = [];
        this.lastSelected = "";
    }


    SwitchControls()
    {
        this.SetControls(this.isPlayerTurn);
    }

    HandleSelection = (ev: Event): void =>
    {
        let selectedCell = (ev.currentTarget as HTMLElement)!;
        const isSameCell = this.lastSelected == selectedCell.id;

        this.clearSelection();

        if (isSameCell)
            return;

        this.highlightedCells = this.core.GetValidMovesFor(selectedCell.id)
        this.setListenerForCells(this.highlightedCells, true, this.HandleMove);
        this.boardRenderer.HighlightCells(this.highlightedCells);

        this.lastSelected = selectedCell.id;
    }

    HandleMove = (ev: Event): void =>
    {
        const from = this.lastSelected;
        const to = (ev.currentTarget as HTMLElement).id;

        this.clearSelection();

        // Promotion always defaults to a queen.
        const piece = this.core.Board.get(from);
        const isPromotion = (piece === Piece.WhitePawn && to.endsWith("8"))
            || (piece === Piece.BlackPawn && to.endsWith("1"));
        const uci = from + to + (isPromotion ? "q" : "");

        if (!this.core.MakeMove(uci))
            return;

        this.boardRenderer.RenderState(this.core.Board);
        this.MoveMade.Invoke(uci);
    }

    Dispose()
    {
        this.clearSelection();
        this.SetControls(false);
    }
}
