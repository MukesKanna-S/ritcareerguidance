import { toast } from 'sonner';

const API_BASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

interface ApiOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    body?: any;
    headers?: Record<string, string>;
}

/**
 * API client for making requests to Supabase Edge Functions
 */
export class ApiClient {
    private baseUrl: string;
    private headers: Record<string, string>;

    constructor() {
        this.baseUrl = `${API_BASE_URL}/functions/v1`;
        this.headers = {
            'Content-Type': 'application/json',
            'apikey': SUPABASE_ANON_KEY || '',
        };
    }

    /**
     * Make an API request
     */
    async request<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
        const { method = 'GET', body, headers = {} } = options;

        try {
            const response = await fetch(`${this.baseUrl}/${endpoint}`, {
                method,
                headers: {
                    ...this.headers,
                    ...headers,
                },
                body: body ? JSON.stringify(body) : undefined,
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({ message: response.statusText }));
                throw new Error(error.message || `API Error: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`API Error [${endpoint}]:`, error);
            toast.error(error instanceof Error ? error.message : 'An error occurred');
            throw error;
        }
    }

    /**
     * GET request
     */
    async get<T>(endpoint: string, headers?: Record<string, string>): Promise<T> {
        return this.request<T>(endpoint, { method: 'GET', headers });
    }

    /**
     * POST request
     */
    async post<T>(endpoint: string, body: any, headers?: Record<string, string>): Promise<T> {
        return this.request<T>(endpoint, { method: 'POST', body, headers });
    }

    /**
     * PUT request
     */
    async put<T>(endpoint: string, body: any, headers?: Record<string, string>): Promise<T> {
        return this.request<T>(endpoint, { method: 'PUT', body, headers });
    }

    /**
     * DELETE request
     */
    async delete<T>(endpoint: string, headers?: Record<string, string>): Promise<T> {
        return this.request<T>(endpoint, { method: 'DELETE', headers });
    }

    /**
     * PATCH request
     */
    async patch<T>(endpoint: string, body: any, headers?: Record<string, string>): Promise<T> {
        return this.request<T>(endpoint, { method: 'PATCH', body, headers });
    }
}

// Export singleton instance
export const apiClient = new ApiClient();
