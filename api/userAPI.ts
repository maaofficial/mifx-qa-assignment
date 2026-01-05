import { APIRequestContext } from '@playwright/test';

export class UserApi {
    constructor(private request: APIRequestContext) {}

    async getUsers(page: number) {
        return await this.request.get(`/api/users?page=${page}`);
    }

    async getSingleUser(id: number) {
        return await this.request.get(`/api/users/${id}`);
    }
}