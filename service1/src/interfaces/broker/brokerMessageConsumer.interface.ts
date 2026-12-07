
export interface MessageConsumer {
  connect(): Promise<void>;

  disconnect(): Promise<void>;

  subscribe<T>(
    topic: string,
    handler: (message: T) => Promise<void>
  ): Promise<void>;
}