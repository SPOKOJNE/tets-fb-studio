"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Bot, Zap, Clock } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold">ChatBuilder</h1>
        </div>
        <nav className="flex gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
              Vytvorte si vlastného AI Chatbota v priebehu niekoľkých minút
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
              Zvýšte angažovanosť zákazníkov a automatizujte podporu s naším ľahko použiteľným nástrojom na tvorbu chatbotov.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/dashboard">Vytvoriť AI Chatbota</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">
              Výhody AI Chatbota pre vaše podnikanie
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary" />
                    Okamžité odpovede
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Poskytnite zákazníkom 24/7 podporu a okamžite odpovedajte na ich otázky, čím sa zvýši spokojnosť a udržanie zákazníkov.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bot className="w-6 h-6 text-primary" />
                    Automatizácia úloh
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Ušetrite čas a zdroje automatizáciou opakujúcich sa úloh, ako je zhromažďovanie údajov, plánovanie a odpovedanie na často kladené otázky.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-6 h-6 text-primary" />
                    Zvýšenie predaja
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  Sprievodca používateľov cez nákupný proces, ponúkanie personalizovaných odporúčaní a zvýšenie konverzií.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-secondary py-6">
          <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground text-sm">
            © 2024 ChatBuilder. Všetky práva vyhradené.
          </div>
      </footer>
    </div>
  );
}
