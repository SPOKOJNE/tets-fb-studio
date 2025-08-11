
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth-context";
import { useLanguage } from "@/hooks/use-language";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { FirebaseError } from "firebase/app";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { signUpWithEmail, user, loading } = useAuth();
  const { t } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast({ variant: "destructive", title: t('error'), description: t('register.error.passwords-do-not-match') });
      return;
    }
    setIsLoading(true);
    try {
      const user = await signUpWithEmail(email, password);
      if (user) {
        toast({ title: t('success'), description: t('register.verification_sent') });
        router.push("/login");
      }
    } catch (error) {
      console.error(error);
      let description = t('register.error');
      if (error instanceof FirebaseError) {
        if (error.code === 'auth/email-already-in-use') {
          description = t('register.error.email-already-in-use');
        }
      }
      toast({ variant: 'destructive', title: t('error'), description });
    } finally {
      setIsLoading(false);
    }
  };

  if (loading || user) {
     return (
        <div className="flex items-center justify-center min-h-screen bg-secondary">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
     );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader>
          <CardTitle className="text-xl">{t('register.title')}</CardTitle>
          <CardDescription>
            {t('register.subtitle')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignUp} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">{t('register.email_label')}</Label>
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
              <Label htmlFor="password">{t('register.password_label')}</Label>
              <Input 
                id="password" 
                type="password" 
                required 
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
               <p className="text-xs text-muted-foreground">{t('register.password_strength')}</p>
            </div>
             <div className="grid gap-2">
              <Label htmlFor="confirm-password">{t('register.confirm_password_label')}</Label>
              <Input 
                id="confirm-password" 
                type="password" 
                required 
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('register.cta_button')}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            {t('register.already_have_account')}{' '}
            <Link href="/login" className="underline">
              {t('login.sign_in')}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
