import { useUser as useClerkUser } from '@clerk/clerk-react';
import { apiClient } from './api-client';

/**
 * Hook to get current user with database sync
 */
export function useUser() {
    const { user, isLoaded, isSignedIn } = useClerkUser();

    return {
        user,
        isLoaded,
        isSignedIn,
        clerkId: user?.id,
        email: user?.primaryEmailAddress?.emailAddress,
        firstName: user?.firstName,
        lastName: user?.lastName,
        fullName: user?.fullName,
        imageUrl: user?.imageUrl,
    };
}

/**
 * Sync Clerk user to database
 */
export async function syncUserToDatabase(clerkUser: any) {
    try {
        const response = await apiClient.post('sync-user', {
            clerkId: clerkUser.id,
            email: clerkUser.primaryEmailAddress?.emailAddress,
            firstName: clerkUser.firstName,
            lastName: clerkUser.lastName,
        });
        return response;
    } catch (error) {
        console.error('Failed to sync user to database:', error);
        throw error;
    }
}

/**
 * Get user from database by Clerk ID
 */
export async function getUserFromDatabase(clerkId: string) {
    try {
        const response = await apiClient.get(`user/${clerkId}`);
        return response;
    } catch (error) {
        console.error('Failed to get user from database:', error);
        return null;
    }
}
