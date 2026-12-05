export default interface IHumanInputHandler
{
    SwitchControls(isInitialTurn: boolean | undefined): void;
    HandleSelection(ev: Event): void;
    HandleMove(): void;
}