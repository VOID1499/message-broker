import { envs } from "../../config/envs";
import { MessageProducer , MessageConsumer , MessageBroker } from "../../interfaces/broker";
import { KafkaConsumer } from "./kafkaConsumer";
import { KafkaProducer } from "./kafkaProducer";
import { Kafka } from "kafkajs";


export class KafkaBroker implements MessageBroker {


  private kafka = new Kafka({
    clientId: envs.KAFKA.CLIENT_ID,
    brokers: envs.KAFKA.BROKERS
  });

  producer: MessageProducer;
  consumer: MessageConsumer;


  constructor() {
    this.producer = new KafkaProducer(this.kafka.producer());
    this.consumer = new KafkaConsumer(this.kafka.consumer({
        groupId:envs.KAFKA.GROUP_ID
    }));
  }
}