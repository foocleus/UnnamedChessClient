import HtmlTableBoard from "./Boards/HtmlTableBoard.js";
import DefaultTheme from "./Themes/DefaultTheme.js";
import startingBoardState from "./Utils/StartingBoardState.js";

let boardContainer = document.getElementById("board-container")!
let tempBoard: HtmlTableBoard = new HtmlTableBoard(boardContainer, DefaultTheme);
tempBoard.RenderState(startingBoardState);