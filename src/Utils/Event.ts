type EventHandler<T> = (data: T) => void;

export default class Event<T>
{
    private handlers: EventHandler<T>[] = [];

    public Subscribe(handler: EventHandler<T>): void
    {
        this.handlers.push(handler);
    }

    public Unsubscribe(handler: EventHandler<T>): void
    {
        this.handlers = this.handlers.filter(h => h !== handler);
    }

    public Invoke(data: T): void
    {
        for (const handler of this.handlers)
        {
            handler(data);
        }
    }
}