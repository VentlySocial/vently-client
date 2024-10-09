import { NewEvent } from "../models/newEvent";
import { Event } from "../models/event";
import { RsvpRequest } from "../models/rsvpRequest";
import { SimpleUser } from "../models/simpleUser";
export declare class EventsApi {
    private apiClient;
    constructor();
    createEvent(newEvent: NewEvent): Promise<Event>;
    updateEvent(uuid: string, updateData: Event): Promise<Event>;
    deleteEvent(uuid: string): Promise<void>;
    getEvent(uuid: string, abortController?: AbortController): Promise<Event | null>;
    rsvp(eventUuid: string): Promise<void>;
    getRsvpsByEvent(eventUuid: string, abortController?: AbortController): Promise<SimpleUser[] | null>;
    getRsvpRequestsByEvent(eventUuid: string, abortController?: AbortController): Promise<RsvpRequest[] | null>;
    respondToRsvpRequest(eventUuid: string, userId: string, accept: boolean): Promise<void>;
    getAttendingEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null>;
    getPastAttendedEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null>;
    getHostingEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null>;
    getPastHostedEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null>;
    getEvents(params: {
        limit?: number;
        offset?: number;
        attending?: boolean;
        hosting?: boolean;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null>;
}
declare const _default: EventsApi;
export default _default;
