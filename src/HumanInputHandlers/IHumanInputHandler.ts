export default interface IHumanInputHandler
{
    SwitchControls(): void;
    HandleSelection(ev: Event): void;
    HandleMove(): void;
    Dispose(): void;
}