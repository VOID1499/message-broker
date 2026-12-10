import type { Consumer } from "kafkajs";
import { type MessageHandler , type MessageType, type MessageConsumer } from "../../interfaces/broker/index.js";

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

    //objeto real que expone kafkajs
    await this.consumer.run({
      eachMessage: async ({ message }) => {

        //objeto de kafka
        //console.log(message)
        if (!message.value) return;

        const data = JSON.parse(
          message.value.toString()
        ) as MessageType<T>;

        //funcion handler
        await handler(data);
      }
    });
  }
}
