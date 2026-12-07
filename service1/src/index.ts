import { KafkaBroker } from "./message-broker/kafka/kafkaBroker";

const kafka = new KafkaBroker();

async function main() {

  // Conectar ambos componentes
  await kafka.producer.connect();
  await kafka.consumer.connect();

  // Suscribirse al topic
  await kafka.consumer.subscribe(
    "test-topic",
    async (message) => {
      console.log("Mensaje recibido:", message);
    }
  );

  // Publicar mensaje
  await kafka.producer.publish("test-topic", {
    id: 1,
    message: "Hola desde Kafka!"
  });

}

main().catch(console.error);