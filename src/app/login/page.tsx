"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/auth-context";
import { useLanguage } from "@/hooks/use-language";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { FirebaseError } from "firebase/app";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48px" height="48px" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.99,34.546,44,29.836,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
    </svg>
);

const AppleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <title>Apple</title>
        <path d="M12.15,2.52a4.47,4.47,0,0,0-3.3,1.7A4.2,4.2,0,0,0,7.75,7.22a8.53,8.53,0,0,0,2.33,6.33,6,6,0,0,0,4.2,2c.18,0,.35,0,.53,0a3.63,3.63,0,0,0,3.23-2.45,1,1,0,0,0-.7-1.33,1,1,0,0,0-1.32.7,1.54,1.54,0,0,1-1.85,1.11c-.35,0-.71,0-1.06-.21a6.39,6.39,0,0,1-3-4.88,14.5,14.5,0,0,1,1.19-5.15,1.88,1.88,0,0,1,3.12.89,1,1,0,0,0,1.33.69,1,1,0,0,0,.68-1.32,4.45,4.45,0,0,0-3.1-2.14ZM15,1.42A2.78,2.78,0,0,0,12.4,4a2.72,2.72,0,0,0,2.58,2.78A2.81,2.81,0,0,0,17.6,4,2.74,2.74,0,0,0,15,1.42Z"/>
    </svg>
)

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSocialLoading, setSocialLoading] = useState<"google" | "apple" | null>(null);

  const { signInWithGoogle, signInWithApple, signInWithEmail } = useAuth();
  const { t } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmail(email, password);
      toast({ title: t('success'), description: t('login.success') });
      router.push('/dashboard');
    } catch (error) {
      console.error(error);
      let description = t('login.error');
      if (error instanceof FirebaseError) {
        if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
          description = t('login.error.user-not-found');
        } else if (error.code === 'auth/wrong-password') {
          description = t('login.error.wrong-password');
        } else if (error.code === 'auth/too-many-requests') {
            description = t('login.error.too-many-requests');
        }
      }
      toast({ variant: 'destructive', title: t('error'), description });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGoogleSignIn = async () => {
    setSocialLoading('google');
    try {
        await signInWithGoogle();
        toast({ title: t('success'), description: t('login.success') });
    } catch (error) {
        toast({ variant: 'destructive', title: t('error'), description: t('login.error') });
    } finally {
        setSocialLoading(null);
    }
  }

  const handleAppleSignIn = async () => {
    setSocialLoading('apple');
    try {
        await signInWithApple();
        toast({ title: t('success'), description: t('login.success') });
    } catch (error) {
        toast({ variant: 'destructive', title: t('error'), description: t('login.error') });
    } finally {
        setSocialLoading(null);
    }
  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader>
          <CardTitle className="text-2xl">{t('login.sign_in')}</CardTitle>
          <CardDescription>
            {t('login.no_account')}{' '}
            <Link href="/register" className="underline">
              {t('login.sign_up')}
            </Link>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignIn} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">{t('login.email_label')}</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">{t('login.password_label')}</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline">
                  {t('login.forgot_password')}
                </Link>
              </div>
              <Input 
                id="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('login.sign_in')}
            </Button>
          </form>
          <Separator className="my-6" />
          <div className="grid gap-4">
            <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={!!isSocialLoading}>
                {isSocialLoading === 'google' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <GoogleIcon className="mr-2 h-4 w-4" />}
              {t('login.sign_in_with_google')}
            </Button>
            <Button variant="outline" className="w-full" onClick={handleAppleSignIn} disabled={!!isSocialLoading}>
                 {isSocialLoading === 'apple' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <AppleIcon className="mr-2 h-4 w-4" />}
              {t('login.sign_in_with_apple')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
