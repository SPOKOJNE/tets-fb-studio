
"use client";

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, ComponentType, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface WithAuthOptions {
    requiredPermission?: string;
    redirectPath?: string;
}

export function withAuth<P extends object>(
  Component: ComponentType<P>, 
  options?: WithAuthOptions
) {
  return function WithAuth(props: P) {
    const { user, loading, hasPermission, userProfile } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (loading) return; 

      // Redirect if not logged in
      if (!user) {
        router.push(options?.redirectPath || '/');
        return;
      }
      
      // Redirect if permission is required and not met
      // This check is delayed until userProfile is loaded
      if (options?.requiredPermission && userProfile && !hasPermission(options.requiredPermission)) {
        router.push(options?.redirectPath || '/dashboard');
      }

    }, [user, userProfile, loading, router, hasPermission]);
    
    // Show loader while checking auth state or if permission check is pending
    if (loading || !user || (options?.requiredPermission && !userProfile)) {
        return (
          <div className="flex items-center justify-center min-h-screen bg-secondary">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        );
    }
    
    // Render component if permission is granted
    if (options?.requiredPermission && !hasPermission(options.requiredPermission)) {
       // Still loading profile or redirecting
       return (
          <div className="flex items-center justify-center min-h-screen bg-secondary">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        );
    }

    return <Component {...props} />;
  };
}
