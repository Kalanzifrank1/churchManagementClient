'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';

export default function Providers({ children }: { children: ReactNode }) {
    // Ensure QueryClient is instantiated once per session to avoid state leakage
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 1000 * 60 * 5, // Data remains fresh for 5 minutes
                        gcTime: 1000 * 60 * 10,    // Garbage collect unused cache after 10 mins
                        retry: 1,                 // Only retry failed requests once before showing error
                        refetchOnWindowFocus: false, // Turn off for predictable performance, or keep true if needed
                    },
                },
            })
    );

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}