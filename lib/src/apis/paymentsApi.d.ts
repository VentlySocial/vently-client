import { TicketTier } from '../models/ticketTier';
import { Currency } from '../models/currency';
export declare class PaymentsApi {
    private apiClient;
    constructor();
    createTicketTier(eventUuid: string, ticketTierData: Partial<TicketTier>): Promise<TicketTier>;
    getTicketTiers(eventUuid: string, abortController?: AbortController): Promise<TicketTier[] | null>;
    deleteTicketTier(ticketTierId: number): Promise<void>;
    getCurrencies(abortController?: AbortController): Promise<Currency[] | null>;
}
declare const _default: PaymentsApi;
export default _default;
