import { OrderEvents } from "../../events/orders-event.enum";


export interface MessageType<T = Record<string, unknown>> {
  headers?: Record<string, string>;
  event: OrderEvents;
  data: T;
}

export type MessageHandler<T = Record<string, unknown>> = (
  message: MessageType<T>
) => Promise<void>