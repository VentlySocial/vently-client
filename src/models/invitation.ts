import { SimpleUser } from "./simpleUser.js";

export interface Invitation {
    event_id: string,
    inviter: SimpleUser,
    invitee?: SimpleUser,
    email: string,
    status: boolean
}