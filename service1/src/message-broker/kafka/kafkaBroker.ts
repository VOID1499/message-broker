import { envs } from "../../config/envs";
import { MessageProducer , MessageConsumer , MessageBroker } from "../../interfaces/broker";
import { KafkaConsumer } from "./kafkaConsumer";
import { KafkaProducer } from "./kafkaProducer";
import { Kafka, logLevel } from "kafkajs";


export class KafkaBroker implements MessageBroker {


  //instancia del cliente
  private kafka = new Kafka({
    clientId: envs.KAFKA.CLIENT_ID, //corresponde al nombre del servicio que se conectara al broker
    brokers: envs.KAFKA.BROKERS,
    logLevel:logLevel.INFO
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