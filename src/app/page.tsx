"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Bot, Zap, Clock, Package, FileInput, Cog, Code } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export default function LandingPage() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold">{t("landing.header.title")}</h1>
        </div>
        <nav className="flex gap-4">
          <Button asChild>
            <Link href="/dashboard">{t("sidebar.dashboard")}</Link>
          </Button>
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
              <Button size="lg" asChild>
                <Link href="/dashboard">{t("landing.hero.cta_button")}</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">
              {t("landing.how_it_works.title")}
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="flex flex-col items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                      <Package className="w-6 h-6" />
                    </div>
                    {t("landing.how_it_works.step1_title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t("landing.how_it_works.step1_content")}</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="flex flex-col items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                      <FileInput className="w-6 h-6" />
                    </div>
                    {t("landing.how_it_works.step2_title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                   <p className="text-muted-foreground">{t("landing.how_it_works.step2_content")}</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="flex flex-col items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                      <Cog className="w-6 h-6" />
                    </div>
                    {t("landing.how_it_works.step3_title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                   <p className="text-muted-foreground">{t("landing.how_it_works.step3_content")}</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="flex flex-col items-center gap-4">
                     <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                      <Code className="w-6 h-6" />
                    </div>
                    {t("landing.how_it_works.step4_title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                   <p className="text-muted-foreground">{t("landing.how_it_works.step4_content")}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">
              {t("landing.features.title")}
            </h2>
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
                    <Bot className="w-6 h-6 text-primary" />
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
