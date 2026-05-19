import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService, CreateUserDto, User } from '../services/users.services';

// Central cache keys to prevent typos across large files
export const userKeys = {
    all: ['users'] as const,
    lists: () => [...userKeys.all, 'list'] as const,
    detail: (id: string) => [...userKeys.all, 'detail', id] as const,
};

// 1. Hook for Fetching Data (Query)
export function useGetUsers() {
    return useQuery<User[], Error>({
        queryKey: userKeys.lists(),
        queryFn: userService.getAll,
    });
}

// 2. Hook for Mutating Data (Create/Update/Delete)
export function useCreateUser() {
    const queryClient = useQueryClient();

    return useMutation<User, Error, CreateUserDto>({
        mutationFn: userService.create,
        // On success, invalidate cache to trigger automatic background UI updates
        onSuccess: (newUser) => {
            // Option A: Invalidate and refetch behind the scenes
            queryClient.invalidateQueries({ queryKey: userKeys.lists() });

            // Option B: Manually update cache immediately (Performance optimization)
            // queryClient.setQueryData<User[]>(userKeys.lists(), (oldUsers) => 
            //   oldUsers ? [...oldUsers, newUser] : [newUser]
            // );
        },
    });
}