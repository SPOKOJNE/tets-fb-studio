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
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
    <title>Google</title>
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.36 1.62-4.38 1.62-3.82 0-6.94-3.12-6.94-6.94s3.12-6.94 6.94-6.94c2.2 0 3.58.82 4.44 1.62l2.5-2.5C18.96 3.24 16.1 2 12.48 2 7.18 2 3 6.18 3 11.52s4.18 9.52 9.48 9.52c2.82 0 4.9-1 6.36-2.38 1.48-1.42 2.13-3.4 2.13-5.6s0-2.2-.1-2.62z" />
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
