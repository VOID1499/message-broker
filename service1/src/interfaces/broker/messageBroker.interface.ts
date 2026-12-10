import { type PublishType } from "./publish.interface.js";
import { type MessageHandler } from "./subscription.interface.js";

export interface MessageProducer {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  publish<T>(data: PublishType<T>): Promise<boolean>;
}

export interface MessageConsumer {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  subscribe<T>(
    topic: string,
    handler: MessageHandler<T>
  ): Promise<void>;
}

export interface MessageBroker {
  producer: MessageProducer;
  consumer: MessageConsumer;
}


//Interfaz para tipar con instanacias nativas de libreria como kafkajs
export type MessageBrokerType = {
  //producer
  connectProducer:<T>()=>Promise<T> //se espera tipar con el tipo de producer de kafkajs u otra libreria
  disconnectProducer:()=>Promise<void>
  publish:(data:PublishType)=>Promise<boolean>
  //consumer
  connectConsumer:<T>()=>Promise<T> //se esoera tuoar con el tipo de consumer de kafkajs u otra libreria
  diconnectConsumer:()=>Promise<void>
  subscribe:(messageHandler:MessageHandler,topic:string)=>Promise<void>

}
