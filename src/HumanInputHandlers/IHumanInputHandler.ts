import type GameEvent from "../Utils/Event.js";

export default interface IHumanInputHandler
{
    // Raised after the player made a legal move; carries the move in UCI notation.
    readonly MoveMade: GameEvent<string>;
    SwitchControls(): void;
    HandleSelection(ev: Event): void;
    HandleMove(ev: Event): void;
    Dispose(): void;
}