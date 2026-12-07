import { OrderEvents } from "../../events/orders-event.enum";

export interface MessageType {
    headers:Record<string,any>,
    event:OrderEvents,
    data:Record<string,any>
}


