import { NewOrganization } from "../models/newOrganization";
import { Organization } from "../models/organization";
import { SimpleUser } from "../models/simpleUser";
export declare class OrganizationsApi {
    private apiClient;
    constructor();
    createOrganization(newOrganization: Partial<NewOrganization>): Promise<Organization>;
    getOrganizationFollowers(uuid: string, abortController?: AbortController): Promise<SimpleUser[] | null>;
    getOrganization(uuid: string, abortController?: AbortController): Promise<Organization | null>;
    updateOrganization(uuid: string, updateData: Partial<NewOrganization>): Promise<Organization | null>;
    deleteOrganization(uuid: string): Promise<void>;
    getAllOrganizations(abortController?: AbortController): Promise<Organization[] | null>;
    followOrganization(uuid: string): Promise<void>;
    unfollowOrganization(uuid: string): Promise<void>;
    inviteOwner(organizationUuid: string, invitedUserUuid: string): Promise<any>;
    respondToOwnerInvitation(organizationUuid: string, accepted: boolean): Promise<void>;
}
declare const _default: OrganizationsApi;
export default _default;
