import { OrderEvents } from "../../events/orders-event.enum.js";
import { type KafkaTopic } from "../../events/types/kafka-topics.type.js";

export type MessageHeaders = Record<
  string,
  string | Buffer | (string | Buffer)[]
>;

export interface PublishType<T = Record<string, unknown>> {
  headers: MessageHeaders;
  topic: KafkaTopic;
  event: OrderEvents;
  message: T;
}