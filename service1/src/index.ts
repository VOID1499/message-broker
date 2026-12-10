import { KafkaBroker } from "./message-broker/kafka/kafkaBroker.js";
import { type KafkaTopic } from "./events/types/kafka-topics.type.js";
import { OrderEvents } from "./events/orders-event.enum.js";

const kafka = new KafkaBroker();

async function main() {

  // Conectar ambos componentes
  await kafka.producer.connect();
  await kafka.consumer.connect();

  // Suscribirse al topic 
  await kafka.consumer.subscribe("OrdersEvents",async (message) => {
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