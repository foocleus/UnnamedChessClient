import type Core from "./Core";
import type IHumanInputHandler from "./HumanInputHandlers/IHumanInputHandler";

export default class Game
{
    constructor(public inputHandler1: IHumanInputHandler, public inputHandler2?: IHumanInputHandler)
    {

    }
}

