import type GridTableBoardRenderer from "./BoardRenderers/GridTableBoardRenderer";
import type IBoardRenderer from "./BoardRenderers/IBoardRenderer";
import type Core from "./Core";
import HtmlHumanInputHandler from "./HumanInputHandlers/HtmlHumanInputHandler.js";
import type IHumanInputHandler from "./HumanInputHandlers/IHumanInputHandler.js";

export default class Game
{

    private inputHandler1: IHumanInputHandler;
    private inputHandler2: IHumanInputHandler | undefined;
    private turnCount: number = 0;
    private isWhiteTurn: boolean = true;

    constructor(vsComputer: boolean, core: Core, board: GridTableBoardRenderer)
    {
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
    }

    get TurnCount() { return this.turnCount }
    get IsWhiteTurn() { return this.isWhiteTurn }

    endTurn = (): void =>
    {
        this.isWhiteTurn = !this.isWhiteTurn;
        this.inputHandler1.SwitchControls();
        this.inputHandler2?.SwitchControls();
        this.turnCount++;
    }

    Dispose()
    {
        this.inputHandler1.Dispose();
        this.inputHandler2?.Dispose();
    }
}


