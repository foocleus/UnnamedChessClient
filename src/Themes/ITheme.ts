import type { Property } from 'csstype';
import type Piece from "../Utils/Piece.js"

export default interface ITheme
{
    name: string;
    boardColors: [black: Property.Color, white: Property.Color];
    piecesDirectory: string
}