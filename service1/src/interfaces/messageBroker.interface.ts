import { MessageConsumer, MessageProducer } from "./index"

export interface MessageBroker {
  producer: MessageProducer;
  consumer: MessageConsumer;
}
