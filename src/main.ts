import GridTableBoardRenderer from "./BoardRenderers/GridTableBoardRenderer.js";
import Core from "./Core.js";
import DefaultTheme from "./Themes/DefaultTheme.js";
// import Game from "./Game.js";
import HtmlHumanInputHandler from "./HumanInputHandlers/HtmlHumanInputHandler.js";
import startingStates from "./Utils/StartingState.js";

const boardContainer = document.getElementById("board-container")!
const onDeviceBtn = document.getElementById("on-device-btn")!

let core: Core = new Core();
let board: GridTableBoardRenderer = new GridTableBoardRenderer(core, boardContainer, DefaultTheme);
// let game: Game;
board.RenderState(startingStates.boardState);

onDeviceBtn.addEventListener('click', () =>
{
    var plr1 = new HtmlHumanInputHandler(true, core, board);
    var plr2 = new HtmlHumanInputHandler(false, core, board);
});