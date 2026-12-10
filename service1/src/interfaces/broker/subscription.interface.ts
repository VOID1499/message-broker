import { OrderEvents } from "../../events/orders-event.enum.js";

//tipado para el mensaje del consumer
export interface MessageType<T = Record<string, unknown>> {
  headers?: Record<string, string>;
  event: OrderEvents;
  data: T;
}

//tipado para la funcion manejadora del mensaje
export type MessageHandler<T = Record<string, unknown>> = (
  message: MessageType<T>
) => Promise<void>