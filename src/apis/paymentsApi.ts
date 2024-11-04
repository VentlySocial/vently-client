import { ApiClient, Service } from '../utils/apiClient.js';
import { TicketTier } from '../models/ticketTier.js';
import { Currency } from '../models/currency.js';
import BaseApi from './baseApi.js';
import { Configs } from '../utils/configs.js';
import { VentlyClient } from '../ventlyClient.js';

export enum StripeUI {
    Onboarding = "onboarding",
    NotificationBanner = "notification_banner",
    Payouts = "payouts",
    Payments = "payments"
}

export class PaymentsApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public setup() {
        // No setup needed
    }

    public getStripePublishableKey(): string {
        return VentlyClient.Config.STRIPE_PUBLISHABLE_KEY;
    }

    public async createTicketTier(eventUuid: string, ticketTierData: Partial<TicketTier>): Promise<TicketTier> {
        return await this.apiClient.post<TicketTier>(`/events/${eventUuid}/ticket-tiers`, ticketTierData);
    }

    public async getTicketTiers(eventUuid: string, abortController?: AbortController): Promise<TicketTier[] | null> {
        return await this.apiClient.get<TicketTier[]>(`/events/${eventUuid}/ticket-tiers`, abortController);
    }

    public async deleteTicketTier(ticketTierId: number): Promise<void> {
        await this.apiClient.delete(`/ticket-tiers/${ticketTierId}`, {});
    }

    public async getCurrencies(abortController?: AbortController): Promise<Currency[] | null> {
        return await this.apiClient.get<Currency[]>('/currencies', abortController);
    }

    public async getStripeAccountIdForCurrentUser(abortController?: AbortController): Promise<string | null> {
        const result = await this.apiClient.get<any>('/payments/accounts', abortController);
        return result.account as string;
    }

    public async getStripeAccountIdForOrganization(organizationId: string, abortController?: AbortController): Promise<string | null> {
        const result = await this.apiClient.get<any>(`/organizations/${organizationId}/payments/accounts`, abortController);
        return result.account as string;
    }

    public async getStripeAccountSessionClientSecretForCurrentUser(ui: StripeUI, abortController?: AbortController): Promise<string | null> {
        const result = await this.apiClient.get<any>(`/payments/accounts/sessions?ui=${ui}`, abortController);
        return result.client_secret as string;
    }

    public async getStripeAccountSessionClientSecretForOrganization(organizationId: string, ui: StripeUI, abortController?: AbortController): Promise<string | null> {
        const result = await this.apiClient.get<any>(`/organizations/${organizationId}/payments/accounts/sessions?ui=${ui}`, abortController);
        return result.client_secret as string;
    }

    public async hasSellerAccount(abortController?: AbortController): Promise<boolean> {
        const result = await this.apiClient.get<any>('/me/payments/sellers/account', abortController);
        return result.hasAccount as boolean;
    }

    public async organizationHasSellerAccount(organizationId: string, abortController?: AbortController): Promise<boolean> {
        const result = await this.apiClient.get<any>(`/organizations/${organizationId}/payments/sellers/account`, abortController);
        return result.hasAccount as boolean;
    }

    public async getPaymentIntent(ticketTierUuid: string, eventUuid: string): Promise<string | null> {
        const result = await this.apiClient.post<any>(`/payments/intent`, { eventUuid, ticketTierUuid });
        return result.client_secret as string;
    }
}

export default new PaymentsApi();
