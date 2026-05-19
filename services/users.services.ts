import api from '@/lib/axios';

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    membershipDate: Date | string;
    gender: 'male' | 'female' | 'other';
    roleInChurch: 'MEMBER' | 'ELDER' | 'DEACON' | 'PASTOR';
    isActive: boolean;
    familyId?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface UsersResponse {
    members: User[];
}

export interface CreateUserDto {
    name: string;
    email: string;
}

export const userService = {
    getAll: async (): Promise<User[]> => {
        const { data } = await api.get<UsersResponse>('/members/all');
        return data.members as User[]; // Assuming the API response has a 'members' field containing the user array
    },

    getById: async (id: string): Promise<User> => {
        const { data } = await api.get<User>(`/users/${id}`);
        return data;
    },

    create: async (payload: CreateUserDto): Promise<User> => {
        const { data } = await api.post<User>('/users', payload);
        return data;
    },
};