import type GridTableBoardRenderer from "./BoardRenderers/GridTableBoardRenderer";
import type IBoardRenderer from "./BoardRenderers/IBoardRenderer";
import type Core from "./Core";
import HtmlHumanInputHandler from "./HumanInputHandlers/HtmlHumanInputHandler.js";
import type IHumanInputHandler from "./HumanInputHandlers/IHumanInputHandler.js";

export default class Game
{

    private inputHandler1: IHumanInputHandler;
    private inputHandler2: IHumanInputHandler | undefined;
    private core: Core;
    private turnCount: number = 0;

    constructor(vsComputer: boolean, core: Core, board: GridTableBoardRenderer)
    {
        this.core = core;

        //TODO: Decouple from HtmlHumanInputHandler and GridTableBoardRenderer
        const player1Side: boolean = Boolean(Math.round(Math.random()));
        this.inputHandler1 = new HtmlHumanInputHandler(player1Side, core, board);

        if (!vsComputer)
        {
            this.inputHandler2 = new HtmlHumanInputHandler(!player1Side, core, board);
        }
        else
        {
            //TODO: Rewrite to be compatible with vsComputer
        }

        this.inputHandler1.MoveMade.Subscribe(this.endTurn);
        this.inputHandler2?.MoveMade.Subscribe(this.endTurn);
    }

    get TurnCount() { return this.turnCount }
    get IsWhiteTurn() { return this.core.IsWhiteTurn }

    // Runs after a player's move succeeded: Core has already passed the turn.
    endTurn = (): void =>
    {
        this.inputHandler1.SwitchControls();
        this.inputHandler2?.SwitchControls();
        this.turnCount++;
    }

    Dispose()
    {
        this.inputHandler1.MoveMade.Unsubscribe(this.endTurn);
        this.inputHandler2?.MoveMade.Unsubscribe(this.endTurn);
        this.inputHandler1.Dispose();
        this.inputHandler2?.Dispose();
    }
}


