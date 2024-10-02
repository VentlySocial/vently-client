import { Currency } from "./currency";

export interface TicketTier {
    uuid: string;
    user_id: number;
    event_id: number;
    ticket_limit?: number;
    expires?: Date;
    currency_id: Currency;
    price?: number;
    label: string;
}