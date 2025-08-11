
"use client";

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, ComponentType } from 'react';
import { Skeleton } from './ui/skeleton';

export function withAuth<P extends object>(Component: ComponentType<P>) {
  return function WithAuth(props: P) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!loading && !user) {
        router.push('/login');
      }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="flex flex-col space-y-3 p-8">
              <div className="flex items-center justify-between space-y-2">
                <Skeleton className="h-8 w-1/4 rounded-xl" />
              </div>
              <Skeleton className="h-[200px] w-full rounded-xl" />
              <div className="grid gap-8 grid-cols-1 xl:grid-cols-3">
                 <div className="xl:col-span-2 space-y-8">
                    <Skeleton className="h-[200px] w-full rounded-xl" />
                 </div>
                 <div className="space-y-8">
                    <Skeleton className="h-[200px] w-full rounded-xl" />
                 </div>
              </div>
            </div>
          );
    }

    return <Component {...props} />;
  };
}
