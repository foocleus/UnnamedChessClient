import type IBoardRenderer from "./BoardRenderers/IBoardRenderer.js";
import Piece from './Utils/Piece.js'
import startingStates from "./Utils/StartingState.js"

type CastlingRight = 'K' | 'Q' | 'k' | 'q';

// A fully resolved move: everything needed to apply it to a board.
interface Move
{
    from: string;
    to: string;
    piece: Piece;
    captured: Piece;           // Piece.None when nothing is captured
    capturedSquare: string;    // equals `to`, except for en passant
    promotion: Piece;          // Piece.None when the move is not a promotion
    isDoublePush: boolean;
    rookFrom: string | null;   // castling only
    rookTo: string | null;     // castling only
}

type Offsets = ReadonlyArray<readonly [number, number]>;

const KNIGHT_OFFSETS: Offsets = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const KING_OFFSETS: Offsets = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const ROOK_DIRECTIONS: Offsets = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const BISHOP_DIRECTIONS: Offsets = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

// Castling rights lost when a piece moves from, or is captured on, the given square.
const CASTLING_RIGHTS_LOST_ON: Readonly<Record<string, readonly CastlingRight[]>> = {
    e1: ['K', 'Q'], a1: ['Q'], h1: ['K'],
    e8: ['k', 'q'], a8: ['q'], h8: ['k'],
};

const squareName = (file: number, rank: number): string => String.fromCharCode(97 + file) + (rank + 1);
const fileOf = (square: string): number => square.charCodeAt(0) - 97;
const rankOf = (square: string): number => square.charCodeAt(1) - 49;
const isOnBoard = (file: number, rank: number): boolean => file >= 0 && file < 8 && rank >= 0 && rank < 8;

const pieceAt = (board: Map<string, Piece>, square: string): Piece => board.get(square) ?? Piece.None;
const isWhitePiece = (piece: Piece): boolean => piece !== Piece.None && piece === piece.toUpperCase();

// True when every square strictly between `from` and `to` is empty (they must share a rank, file or diagonal).
function isPathClear(board: Map<string, Piece>, from: string, to: string): boolean
{
    const stepFile = Math.sign(fileOf(to) - fileOf(from));
    const stepRank = Math.sign(rankOf(to) - rankOf(from));
    let file = fileOf(from) + stepFile;
    let rank = rankOf(from) + stepRank;

    while (file !== fileOf(to) || rank !== rankOf(to))
    {
        if (pieceAt(board, squareName(file, rank)) !== Piece.None)
            return false;

        file += stepFile;
        rank += stepRank;
    }
    return true;
}

// True when any piece of the given colour attacks `square`.
function isSquareAttacked(board: Map<string, Piece>, square: string, byWhite: boolean): boolean
{
    const file = fileOf(square);
    const rank = rankOf(square);

    const pawn = byWhite ? Piece.WhitePawn : Piece.BlackPawn;
    const knight = byWhite ? Piece.WhiteKnight : Piece.BlackKnight;
    const bishop = byWhite ? Piece.WhiteBishop : Piece.BlackBishop;
    const rook = byWhite ? Piece.WhiteRook : Piece.BlackRook;
    const queen = byWhite ? Piece.WhiteQueen : Piece.BlackQueen;
    const king = byWhite ? Piece.WhiteKing : Piece.BlackKing;

    // A white pawn attacks diagonally upwards, so it sits one rank below the target (black: above).
    const pawnRank = byWhite ? rank - 1 : rank + 1;
    for (const pawnFile of [file - 1, file + 1])
    {
        if (isOnBoard(pawnFile, pawnRank) && pieceAt(board, squareName(pawnFile, pawnRank)) === pawn)
            return true;
    }

    for (const [df, dr] of KNIGHT_OFFSETS)
    {
        if (isOnBoard(file + df, rank + dr) && pieceAt(board, squareName(file + df, rank + dr)) === knight)
            return true;
    }

    for (const [df, dr] of KING_OFFSETS)
    {
        if (isOnBoard(file + df, rank + dr) && pieceAt(board, squareName(file + df, rank + dr)) === king)
            return true;
    }

    const slides = (directions: Offsets, slider: Piece): boolean =>
    {
        for (const [df, dr] of directions)
        {
            let f = file + df;
            let r = rank + dr;

            while (isOnBoard(f, r))
            {
                const found = pieceAt(board, squareName(f, r));
                if (found !== Piece.None)
                {
                    if (found === slider || found === queen)
                        return true;
                    break;
                }
                f += df;
                r += dr;
            }
        }
        return false;
    };

    return slides(ROOK_DIRECTIONS, rook) || slides(BISHOP_DIRECTIONS, bishop);
}

function isKingAttacked(board: Map<string, Piece>, white: boolean): boolean
{
    const king = white ? Piece.WhiteKing : Piece.BlackKing;

    for (const [square, piece] of board)
    {
        if (piece === king)
            return isSquareAttacked(board, square, !white);
    }
    return false;
}

// Plays the move on `board`, mutating it. Does not validate anything.
function applyToBoard(board: Map<string, Piece>, move: Move): void
{
    board.set(move.from, Piece.None);
    board.set(move.capturedSquare, Piece.None);
    board.set(move.to, move.promotion !== Piece.None ? move.promotion : move.piece);

    if (move.rookFrom !== null && move.rookTo !== null)
    {
        board.set(move.rookTo, pieceAt(board, move.rookFrom));
        board.set(move.rookFrom, Piece.None);
    }
}

export default class Core
{
    private boardState: Map<string, Piece>;
    private whitePieces: Map<string, Piece>;
    private blackPieces: Map<string, Piece>;

    private isWhiteTurn: boolean = true;
    private castlingRights: Set<CastlingRight> = new Set<CastlingRight>(['K', 'Q', 'k', 'q']);
    private enPassantTarget: string | null = null; // square a pawn may capture onto en passant this turn

    // private
    // private board: IBoardRenderer;

    constructor()
    {
        // this.board = board;
        this.boardState = new Map(startingStates.boardState);
        this.whitePieces = new Map(startingStates.whitePieces);
        this.blackPieces = new Map(startingStates.blackPieces);
        this.ResetBoard();
    }

    get Board(): Map<string, Piece>
    {
        return this.boardState;
    }
    get WhitePieces(): Map<string, Piece>
    {
        return this.whitePieces;
    }
    get BlackPieces(): Map<string, Piece>
    {
        return this.blackPieces;
    }
    get IsWhiteTurn(): boolean
    {
        return this.isWhiteTurn;
    }

    // Restores the starting position. The maps are refilled in place, because
    // other objects (e.g. input handlers) hold references to them.
    ResetBoard()
    {
        const refill = (target: Map<string, Piece>, source: Map<string, Piece>) =>
        {
            target.clear();
            source.forEach((piece, square) => target.set(square, piece));
        };

        refill(this.boardState, startingStates.boardState);
        refill(this.whitePieces, startingStates.whitePieces);
        refill(this.blackPieces, startingStates.blackPieces);

        this.isWhiteTurn = true;
        this.castlingRights = new Set<CastlingRight>(['K', 'Q', 'k', 'q']);
        this.enPassantTarget = null;
    }

    /**
     * Plays a move given in UCI notation ("e2e4", "e1g1" for castling, "e7e8q" for promotion).
     * Returns false and leaves the state untouched if the string is malformed or the move is
     * illegal for the side to move (including leaving its own king in check). Returns true
     * after applying the move, which also passes the turn to the other side.
     */
    MakeMove(uci: string): boolean
    {
        const match = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(uci);
        const [, from, to, promotion] = match ?? [];
        if (from === undefined || to === undefined)
            return false;

        const move = this.buildMove(from, to, promotion);
        if (move === null)
            return false;

        if (this.leavesKingInCheck(move))
            return false;

        this.commitMove(move);
        return true;
    }

    /**
     * Returns the cells the piece standing on `cell` can legally move to, e.g. "e2" -> ["e3", "e4"].
     * Exactly the destinations for which MakeMove would succeed: so the result is empty for an
     * empty cell, an invalid cell, or a piece that doesn't belong to the side to move. A promotion
     * square is listed once, although it can be reached with four different promotion pieces.
     * Does not change the state.
     */
    GetValidMovesFor(cell: string): string[]
    {
        if (!/^[a-h][1-8]$/.test(cell))
            return [];

        const moves: string[] = [];

        for (const file of 'abcdefgh')
        {
            for (let rank = 1; rank <= 8; rank++)
            {
                const to = file + String(rank);

                // A pawn reaching the last rank is only accepted with a promotion piece, so retry with a queen.
                const move = this.buildMove(cell, to, undefined) ?? this.buildMove(cell, to, 'q');

                if (move !== null && !this.leavesKingInCheck(move))
                    moves.push(to);
            }
        }
        return moves;
    }

    // True if playing the move would leave the mover's own king attacked.
    private leavesKingInCheck(move: Move): boolean
    {
        const boardAfter = new Map(this.boardState);
        applyToBoard(boardAfter, move);
        return isKingAttacked(boardAfter, this.isWhiteTurn);
    }

    // Checks that the side to move can make this move by the movement rules of the piece
    // (castling and en passant included) and resolves it. Does not check for self-check.
    private buildMove(from: string, to: string, promotionLetter: string | undefined): Move | null
    {
        const board = this.boardState;
        const white = this.isWhiteTurn;

        const piece = pieceAt(board, from);
        if (piece === Piece.None || isWhitePiece(piece) !== white)
            return null;

        const target = pieceAt(board, to);
        if (target !== Piece.None && isWhitePiece(target) === white)
            return null;

        const df = fileOf(to) - fileOf(from);
        const dr = rankOf(to) - rankOf(from);
        const adf = Math.abs(df);
        const adr = Math.abs(dr);

        const move: Move = {
            from, to, piece,
            captured: target,
            capturedSquare: to,
            promotion: Piece.None,
            isDoublePush: false,
            rookFrom: null,
            rookTo: null,
        };

        switch (piece.toLowerCase())
        {
            case 'n':
                if (adf * adr !== 2)
                    return null;
                break;

            case 'b':
                if (adf !== adr || !isPathClear(board, from, to))
                    return null;
                break;

            case 'r':
                if ((df !== 0 && dr !== 0) || !isPathClear(board, from, to))
                    return null;
                break;

            case 'q':
                if ((adf !== adr && df !== 0 && dr !== 0) || !isPathClear(board, from, to))
                    return null;
                break;

            case 'k':
                if (Math.max(adf, adr) !== 1 && !this.resolveCastling(move, df, dr))
                    return null;
                break;

            case 'p':
                if (!this.resolvePawnMove(move, df, dr))
                    return null;
                break;

            default:
                return null;
        }

        // Promotion is required on the last rank, and only there.
        const isPromotion = piece === (white ? Piece.WhitePawn : Piece.BlackPawn) && rankOf(to) === (white ? 7 : 0);
        if (isPromotion)
        {
            if (promotionLetter === undefined)
                return null;
            move.promotion = (white ? promotionLetter.toUpperCase() : promotionLetter) as Piece;
        }
        else if (promotionLetter !== undefined)
        {
            return null;
        }

        return move;
    }

    private resolvePawnMove(move: Move, df: number, dr: number): boolean
    {
        const board = this.boardState;
        const white = this.isWhiteTurn;
        const forward = white ? 1 : -1;
        const startRank = white ? 1 : 6;

        if (df === 0)
        {
            // Pushes can never capture.
            if (move.captured !== Piece.None)
                return false;

            if (dr === 2 * forward)
            {
                const crossed = squareName(fileOf(move.from), startRank + forward);
                if (rankOf(move.from) !== startRank || pieceAt(board, crossed) !== Piece.None)
                    return false;
                move.isDoublePush = true;
                return true;
            }
            return dr === forward;
        }

        if (Math.abs(df) !== 1 || dr !== forward)
            return false;

        if (move.captured !== Piece.None)
            return true; // ordinary diagonal capture (own pieces were already rejected)

        // Empty diagonal square: only legal as en passant.
        if (move.to !== this.enPassantTarget)
            return false;

        const victimSquare = squareName(fileOf(move.to), rankOf(move.from));
        const victim = pieceAt(board, victimSquare);
        if (victim !== (white ? Piece.BlackPawn : Piece.WhitePawn))
            return false;

        move.capturedSquare = victimSquare;
        move.captured = victim;
        return true;
    }

    // The king moves two squares along its home rank. Requires the right to be intact, the
    // squares between king and rook to be empty, and the king not to start in, or pass through,
    // check. (The landing square is covered by the general self-check test in MakeMove.)
    private resolveCastling(move: Move, df: number, dr: number): boolean
    {
        const board = this.boardState;
        const white = this.isWhiteTurn;
        const rank = white ? '1' : '8';

        if (dr !== 0 || Math.abs(df) !== 2 || move.from !== 'e' + rank)
            return false;

        const kingside = df > 0;
        const right: CastlingRight = white ? (kingside ? 'K' : 'Q') : (kingside ? 'k' : 'q');
        if (!this.castlingRights.has(right))
            return false;

        const rookFrom = (kingside ? 'h' : 'a') + rank;
        const rookTo = (kingside ? 'f' : 'd') + rank;
        if (pieceAt(board, rookFrom) !== (white ? Piece.WhiteRook : Piece.BlackRook))
            return false;

        const between = kingside ? ['f', 'g'] : ['b', 'c', 'd'];
        if (between.some(file => pieceAt(board, file + rank) !== Piece.None))
            return false;

        if (isSquareAttacked(board, move.from, !white) || isSquareAttacked(board, rookTo, !white))
            return false;

        move.rookFrom = rookFrom;
        move.rookTo = rookTo;
        return true;
    }

    // Applies an already validated move to the real state and passes the turn.
    private commitMove(move: Move): void
    {
        const own = this.isWhiteTurn ? this.whitePieces : this.blackPieces;
        const opponent = this.isWhiteTurn ? this.blackPieces : this.whitePieces;

        applyToBoard(this.boardState, move);

        own.delete(move.from);
        own.set(move.to, move.promotion !== Piece.None ? move.promotion : move.piece);

        if (move.captured !== Piece.None)
            opponent.delete(move.capturedSquare);

        if (move.rookFrom !== null && move.rookTo !== null)
        {
            const rook = pieceAt(this.boardState, move.rookTo);
            own.delete(move.rookFrom);
            own.set(move.rookTo, rook);
        }

        // Moving the king or a rook, or capturing a rook on its home square, forfeits castling rights.
        for (const square of [move.from, move.to])
            CASTLING_RIGHTS_LOST_ON[square]?.forEach(right => this.castlingRights.delete(right));

        this.enPassantTarget = move.isDoublePush
            ? squareName(fileOf(move.from), (rankOf(move.from) + rankOf(move.to)) / 2)
            : null;

        this.isWhiteTurn = !this.isWhiteTurn;
    }
}