import type { Consumer } from "kafkajs";
import type { MessageConsumer, MessageHandler, MessageType } from "../../interfaces/broker";

export class KafkaConsumer implements MessageConsumer {

  constructor(private readonly consumer: Consumer) {}

  async connect(): Promise<void> {
    await this.consumer.connect();
    console.log("consumer conectado")
  }

  async disconnect(): Promise<void> {
    await this.consumer.disconnect();
  }

  async subscribe<T>(
    topic: string,
    handler: MessageHandler<T>
  ): Promise<void> {

    await this.consumer.subscribe({
      topic,
      fromBeginning: false
    });

    await this.consumer.run({
      eachMessage: async ({ message }) => {

        if (!message.value) return;

        const data = JSON.parse(
          message.value.toString()
        ) as MessageType<T>;

        await handler(data);
      }
    });
  }
}
