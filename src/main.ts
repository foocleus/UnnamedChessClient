import GridTableBoardRenderer from "./BoardRenderers/GridTableBoardRenderer.js";
import Core from "./Core.js";
import DefaultTheme from "./Themes/DefaultTheme.js";
// import Game from "./Game.js";
import HtmlHumanInputHandler from "./HumanInputHandlers/HtmlHumanInputHandler.js";
import startingStates from "./Utils/StartingState.js";
import Game from "./Game.js";

const boardContainer = document.getElementById("board-container")!
const onDeviceBtn = document.getElementById("pass-play-btn")!

let core: Core = new Core();
let board: GridTableBoardRenderer = new GridTableBoardRenderer(core, boardContainer, DefaultTheme);
let currentGame: Game;
// let game: Game;
board.RenderState(startingStates.boardState);

onDeviceBtn.addEventListener('click', () =>
{
    currentGame?.Dispose();
    currentGame = new Game(false, core, board);
});