import Piece from "./Piece.js";

const boardState: Map<string, Piece> = new Map([
    ['a1', Piece.WhiteRook],
    ['a2', Piece.WhitePawn],
    ['a3', Piece.None],
    ['a4', Piece.None],
    ['a5', Piece.None],
    ['a6', Piece.None],
    ['a7', Piece.BlackPawn],
    ['a8', Piece.BlackRook],

    ['b1', Piece.WhiteKnight],
    ['b2', Piece.WhitePawn],
    ['b3', Piece.None],
    ['b4', Piece.None],
    ['b5', Piece.None],
    ['b6', Piece.None],
    ['b7', Piece.BlackPawn],
    ['b8', Piece.BlackKnight],

    ['c1', Piece.WhiteBishop],
    ['c2', Piece.WhitePawn],
    ['c3', Piece.None],
    ['c4', Piece.None],
    ['c5', Piece.None],
    ['c6', Piece.None],
    ['c7', Piece.BlackPawn],
    ['c8', Piece.BlackBishop],

    ['d1', Piece.WhiteQueen],
    ['d2', Piece.WhitePawn],
    ['d3', Piece.None],
    ['d4', Piece.None],
    ['d5', Piece.None],
    ['d6', Piece.None],
    ['d7', Piece.BlackPawn],
    ['d8', Piece.BlackQueen],

    ['e1', Piece.WhiteKing],
    ['e2', Piece.WhitePawn],
    ['e3', Piece.None],
    ['e4', Piece.None],
    ['e5', Piece.None],
    ['e6', Piece.None],
    ['e7', Piece.BlackPawn],
    ['e8', Piece.BlackKing],

    ['f1', Piece.WhiteBishop],
    ['f2', Piece.WhitePawn],
    ['f3', Piece.None],
    ['f4', Piece.None],
    ['f5', Piece.None],
    ['f6', Piece.None],
    ['f7', Piece.BlackPawn],
    ['f8', Piece.BlackBishop],

    ['g1', Piece.WhiteKnight],
    ['g2', Piece.WhitePawn],
    ['g3', Piece.None],
    ['g4', Piece.None],
    ['g5', Piece.None],
    ['g6', Piece.None],
    ['g7', Piece.BlackPawn],
    ['g8', Piece.BlackKnight],

    ['h1', Piece.WhiteRook],
    ['h2', Piece.WhitePawn],
    ['h3', Piece.None],
    ['h4', Piece.None],
    ['h5', Piece.None],
    ['h6', Piece.None],
    ['h7', Piece.BlackPawn],
    ['h8', Piece.BlackRook],
]);

const whitePieces: Map<string, Piece> = new Map([
    ['a1', Piece.WhiteRook],
    ['a2', Piece.WhitePawn],

    ['b1', Piece.WhiteKnight],
    ['b2', Piece.WhitePawn],

    ['c1', Piece.WhiteBishop],
    ['c2', Piece.WhitePawn],

    ['d1', Piece.WhiteQueen],
    ['d2', Piece.WhitePawn],

    ['e1', Piece.WhiteKing],
    ['e2', Piece.WhitePawn],

    ['f1', Piece.WhiteBishop],
    ['f2', Piece.WhitePawn],

    ['g1', Piece.WhiteKnight],
    ['g2', Piece.WhitePawn],

    ['h1', Piece.WhiteRook],
    ['h2', Piece.WhitePawn],
]);

const blackPieces: Map<string, Piece> = new Map([
    ['a7', Piece.BlackPawn],
    ['a8', Piece.BlackRook],

    ['b7', Piece.BlackPawn],
    ['b8', Piece.BlackKnight],

    ['c7', Piece.BlackPawn],
    ['c8', Piece.BlackBishop],

    ['d7', Piece.BlackPawn],
    ['d8', Piece.BlackQueen],

    ['e7', Piece.BlackPawn],
    ['e8', Piece.BlackKing],

    ['f7', Piece.BlackPawn],
    ['f8', Piece.BlackBishop],

    ['g7', Piece.BlackPawn],
    ['g8', Piece.BlackKnight],

    ['h7', Piece.BlackPawn],
    ['h8', Piece.BlackRook],
]);

// type StartingStates = [boardState: Map<string, Piece>, whitePieces: Map<string, Piece>, blackPieces: Map<string, Piece>]

export default { boardState, whitePieces, blackPieces };