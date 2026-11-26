import type { Property } from "csstype";
import type ITheme from "./ITheme.js"
import type Piece from "../Utils/Piece.js"

const DefaultTheme: ITheme =
{
    name: "Default theme",
    boardColors: ["#af8360", "#f0dab5"],
    piecesDirectory: "../../static/defaultTheme/"
};

export default DefaultTheme;