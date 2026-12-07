import type { Consumer } from "kafkajs";
import { MessageConsumer } from "../../interfaces";

export class KafkaConsumer implements MessageConsumer {

  constructor(private readonly consumer: Consumer) {}

  async connect(): Promise<void> {
    await this.consumer.connect();
  }

  async disconnect(): Promise<void> {
    await this.consumer.disconnect();
  }

  async subscribe<T>(
    topic: string,
    handler: (message: T) => Promise<void>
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
        ) as T;

        await handler(data);
      }
    });
  }
}

