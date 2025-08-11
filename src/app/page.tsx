
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Clock, Globe, User, LogOut, LayoutDashboard } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/context/auth-context";

export default function LandingPage() {
  const { t, language, setLanguage } = useLanguage();
  const { user, signOut } = useAuth();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="w-full px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <h1 className="text-xl font-bold">{t("landing.header.title")}</h1>
          </Link>
          <Button variant="link" asChild>
            <Link href="/pricing">{t("pricing")}</Link>
          </Button>
        </div>
        <nav className="flex items-center gap-4">
          <div className="flex items-center gap-2">
           <Globe className="h-4 w-4 text-muted-foreground" />
            <Select value={language} onValueChange={(value) => setLanguage(value as 'en' | 'sk')}>
                <SelectTrigger className="w-auto text-xs h-8">
                    <SelectValue placeholder={t('language')} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="sk">Slovenčina</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                </SelectContent>
            </Select>
         </div>
         {user ? (
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/20">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                    <AvatarFallback>
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="sr-only">User menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user.email}</DropdownMenuLabel>
                <DropdownMenuItem asChild className="focus:bg-primary/20 focus:text-foreground">
                  <Link href="/dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    {t("sidebar.dashboard")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut} className="focus:bg-primary/20 focus:text-foreground">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>{t('login.sign_out')}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
         ) : (
            <Button asChild>
              <Link href="/login">{t("login.sign_in")}</Link>
            </Button>
         )}
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
              {t("landing.hero.title")}
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
              {t("landing.hero.subtitle")}
            </p>
            <div className="mt-8">
               {user ? (
                 <Button size="lg" asChild>
                    <Link href="/dashboard">{t("sidebar.dashboard")}</Link>
                 </Button>
                ) : (
                 <Button size="lg" asChild>
                    <Link href="/login">{t("landing.hero.cta_button")}</Link>
                 </Button>
                )}
            </div>
          </div>
        </section>

        <section className="w-full py-8 md:py-16 lg:py-20 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                {t("landing.how_it_works.title")}
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                {t("landing.how_it_works.subtitle")}
              </p>
            </div>
            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2">
                 <div className="hidden lg:block w-full border-t-2 border-dashed border-primary/50"></div>
              </div>

              <div className="relative grid gap-16 md:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: "step1_title", content: "step1_content" },
                  { title: "step2_title", content: "step2_content" },
                  { title: "step3_title", content: "step3_content" },
                  { title: "step4_title", content: "step4_content" },
                ].map((step, index) => {
                  return (
                    <Card key={index} className="text-center bg-background z-10">
                      <CardHeader>
                        <div className="flex justify-center mb-4">
                          <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-full text-primary-foreground text-xl font-bold">
                            {index + 1}
                          </div>
                        </div>
                        <CardTitle className="flex flex-col items-center gap-4">
                          {t(`landing.how_it_works.${step.title}` as any)}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{t(`landing.how_it_works.${step.content}` as any)}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                {t("landing.features.title")}
              </h2>
               <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                {t("landing.features.subtitle")}
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary" />
                    {t("landing.features.card1_title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {t("landing.features.card1_content")}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                     <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
                    {t("landing.features.card2_title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {t("landing.features.card2_content")}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-6 h-6 text-primary" />
                    {t("landing.features.card3_title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {t("landing.features.card3_content")}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-secondary py-6">
          <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground text-sm">
            {t("landing.footer.copyright")}
          </div>
      </footer>
    </div>
  );
}
