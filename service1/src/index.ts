import { KafkaBroker } from "./message-broker/kafka/kafkaBroker";
import { KafkaTopic } from "./events/types/kafka-topics.type";
import { OrderEvents } from "./events/orders-event.enum";

const kafka = new KafkaBroker();

async function main() {

  // Conectar ambos componentes
  await kafka.producer.connect();
  await kafka.consumer.connect();

  // Suscribirse al topic
  await kafka.consumer.subscribe(
    "orders",
    async (message) => {
      console.log("Mensaje recibido:", message);
    }
  );

  // Publicar mensaje
  await kafka.producer.publish({
    headers:{"":""},
    topic:"OrdersEvents",
    event:OrderEvents.CREATED,
    message:{
      id:1,
      user_id:1
    }
  });

}

main().catch(console.error);