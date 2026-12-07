export interface MessageProducer {
  connect(): Promise<void>;

  disconnect(): Promise<void>;

  publish<T>(topic: string,message: T): Promise<void>;

  //publish:(data:PublishType)=>Promise<boolean>
}

