import type { Producer } from "kafkajs";
import { type MessageProducer } from "../../interfaces/broker/messageBroker.interface.js";
import { type PublishType } from "../../interfaces/broker/publish.interface.js";
export class KafkaProducer implements MessageProducer {

  constructor(private readonly producer: Producer) {}

  async connect(): Promise<void> {
    await this.producer.connect();
    console.log("producer conectado")
  }

  async disconnect(): Promise<void> {
    await this.producer.disconnect();
  }

  async publish<T>(data: PublishType<T>): Promise<boolean> {
    try {
      await this.producer.send({
        topic: data.topic,
        messages: [
            {
              key: data.event,
              value: JSON.stringify({
                event: data.event,
                data: data.message
              }),
              headers: data.headers
            }
        ]
      });

      return true;
    } catch (error) {
      return false;
    }
  }
}