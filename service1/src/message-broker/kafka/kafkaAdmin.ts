import type { Kafka, Admin } from "kafkajs";

export class KafkaAdmin {

  private readonly admin: Admin;

  constructor(kafka: Kafka) {
    this.admin = kafka.admin();
  }

  async connect(): Promise<void> {
    await this.admin.connect();
  }

  async disconnect(): Promise<void> {
    await this.admin.disconnect();
  }

  async topicExists(topic: string): Promise<boolean> {
    const topics = await this.admin.listTopics();

    return topics.includes(topic);
  }

  async createTopic(
    topic: string,
    numPartitions = 1
  ): Promise<void> {

    const exists = await this.topicExists(topic);

    if (exists) {
      return;
    }

    await this.admin.createTopics({
      topics: [
        {
          topic,
          numPartitions
        }
      ]
    });
  }

  async deleteTopic(topic: string): Promise<void> {
    const exists = await this.topicExists(topic);

    if (!exists) {
      return;
    }

    await this.admin.deleteTopics({
      topics: [topic]
    });
  }
}