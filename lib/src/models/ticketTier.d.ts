export interface TicketTier {
    name: string;
    description: string;
    price: number;
    label: string;
    currencyId: number;
    ticketLimit: number;
    expires: Date;
}
