import { ApiClient, Service } from "../utils/apiClient.js";
import { NewEvent } from "../models/newEvent.js";
import { Event as VentlyEvent } from "../models/event.js";
import { RsvpRequest } from "../models/rsvpRequest.js";
import { SimpleUser } from "../models/simpleUser.js";
import BaseApi from "./baseApi.js";
import { NewTicketTier } from "../models/newTicketTier.js";
import { TicketTier } from "../models/ticketTier.js";
import { SimpleEvent } from "../models/simpleEvent.js";
import { VentlyClient } from "../ventlyClient.js";
import { SimpleCohost } from "../models/simpleCohost.js";

export enum MaxDateFilter {
    NONE = "none",
    TODAY = "today",
    TOMORROW = "tomorrow",
    WEEK = "week",
    MONTH = "month"
}

export class EventsApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public setup() {
        // No setup needed
    }

    // Creates a new event
    public async createEvent(newEvent: NewEvent): Promise<VentlyEvent> {
        const evt = await this.apiClient.post<VentlyEvent>('/events', newEvent);
        if (evt.cityId) {
            if (VentlyClient.Cities.currentCity.value?.uuid != evt.cityId) {
                const newCity = await VentlyClient.Cities.getCityById(evt.cityId);
                if (newCity) {
                    VentlyClient.Cities.setCurrentCity(newCity);
                }
            }
        }
        return evt;
    }

    // Updates an event
    public async updateEvent(uuid: string, updateData: VentlyEvent): Promise<VentlyEvent> {
        return await this.apiClient.post(`/events/${uuid}`, updateData);
    }

    // Deletes an event
    public async deleteEvent(uuid: string): Promise<void> {
        return await this.apiClient.delete(`/events/${uuid}`, {});
    }

    // Gets an event by uuid
    public async getEvent(uuid: string, abortController?: AbortController): Promise<VentlyEvent | null> {
        return await this.apiClient.get(`/events/${uuid}`, abortController);
    }

    public async getEventByShortUrl(shortUrl: string, abortController?: AbortController): Promise<VentlyEvent | null> {
        return await this.apiClient.get(`/e/${shortUrl}`, abortController);
    }

    // RSVP to an event
    public async rsvp(eventUuid: string, going: boolean, ticketTierId?: number, stripeTransactionId?: string) {
        return await this.apiClient.putWithoutResponse(`/events/${eventUuid}/rsvps`, { status: going ? 0 : 1, ticketTierId, stripeTransactionId });
    }

    // Gets the RSVPs for an event
    public async getRsvpsByEvent(eventUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get(`/events/${eventUuid}/rsvps?limit=${limit}&offset=${offset}`, abortController);
    }

    // Gets the RSVP requests for an event
    public async getRsvpRequestsByEvent(eventUuid: string, abortController?: AbortController): Promise<RsvpRequest[] | null> {
        return await this.apiClient.get(`/events/${eventUuid}/requests`, abortController);
    }

    // Responds to an RSVP request
    public async respondToRsvpRequest(eventUuid: string, userId: string, accept: boolean) {
        return await this.apiClient.putWithoutResponse(`/events/${eventUuid}/requests/${userId}`, { status: accept ? 'accepted' : 'rejected' });
    }

    // Gets events attending upcoming
    public async getAttendingEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        return await this.getEvents({ ...params, attending: true }, abortController);
    }

    // Gets events attended in the past
    public async getPastAttendedEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        cityId?: string;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        return await this.getEvents({ ...params, attending: true, past: true }, abortController);
    }

    // Gets events hosting upcoming
    public async getHostingEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        return await this.getEvents({ ...params, hosting: true }, abortController);
    }

    // Gets events hosted in the past
    public async getPastHostedEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        cityId?: string;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        return await this.getEvents({ ...params, hosting: true, past: true }, abortController);
    }

    public async getPublicEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        cityId?: string;
        latitude?: number;
        longitude?: number;
        radius?: number;
        maxDate?: MaxDateFilter;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        return await this.getEvents({ ...params, attending: false, hosting: false, maxDate: params.maxDate }, abortController);
    }

    public async getPublicEventsForUser(params: {
        limit?: number;
        offset?: number;
        userId: string;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        return await this._getPublicEventsForUser(params.userId, params, abortController);
    }

    public async getPublicEventsForOrganization(params: {
        limit?: number;
        offset?: number;
        organizationId?: string;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        return await this.apiClient.get(`/organizations/${params.organizationId}/events`, abortController);
    }

    // Gets events
    private async getEvents(params: {
        limit?: number;
        offset?: number;
        attending?: boolean;
        hosting?: boolean;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
        latitude?: number;
        longitude?: number;
        radius?: number;
        userId?: string;
        maxDate?: MaxDateFilter;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        const queryParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
                queryParams.append(key, value.toString());
            }
        });
        return await this.apiClient.get(`/events?${queryParams.toString()}`, abortController);
    }

    private async _getPublicEventsForUser(userId: string,params: {
        limit?: number;
        offset?: number;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        const queryParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
                queryParams.append(key, value.toString());
            }
        });
        return await this.apiClient.get(`/users/${userId}/events?${queryParams.toString()}`, abortController);
    }

    private async _getPublicEventsForOrganization(organizationId: string,params: {
        limit?: number;
        offset?: number;
    }, abortController?: AbortController): Promise<SimpleEvent[] | null> {
        const queryParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
                queryParams.append(key, value.toString());
            }
        });
        return await this.apiClient.get(`/organizations/${organizationId}/events?${queryParams.toString()}`, abortController);
    }

    public async addTicketTier(eventId: string, ticketTier: NewTicketTier): Promise<TicketTier | null> {
        return await this.apiClient.post<TicketTier>(`/events/${eventId}/ticket_tiers`, ticketTier);
    }

    public async editTicketTier(eventId: string, ticketTierId: string, ticketTier: NewTicketTier): Promise<TicketTier | null> {
        return await this.apiClient.post<TicketTier>(`/events/${eventId}/ticket_tiers/${ticketTierId}`, ticketTier);
    }

    public async deleteTicketTier(eventId: string, ticketTierId: string): Promise<void> {
        await this.apiClient.delete(`/events/${eventId}/ticket_tiers/${ticketTierId}`, {});
    }

    public async respondToCoHostInvitation(eventId: string, accept: boolean): Promise<void> {
        await this.apiClient.putWithoutResponse(`/events/${eventId}/cohosts`, { status: accept ? 'accepted' : 'rejected' });
    }

    public async getCohosts(eventUuid: string, abortController?: AbortController): Promise<SimpleCohost[] | null> {
        return await this.apiClient.get(`/events/${eventUuid}/cohosts`, abortController);
    }

    public async addCohost(eventUuid: string, userId: string): Promise<void> {
        await this.apiClient.post(`/events/${eventUuid}/cohosts`, { userId });
    }

    public async removeCohost(eventUuid: string, cohostId: string): Promise<void> {
        await this.apiClient.delete(`/events/${eventUuid}/cohosts/${cohostId}`, {});
    }
}

export default new EventsApi();
