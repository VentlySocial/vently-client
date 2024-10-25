import { SimpleUser } from "./simpleUser.js";

export interface ContactList {
    id: string;
    name: string;
    attendees: SimpleUser[];
}