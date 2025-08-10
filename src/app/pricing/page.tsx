"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Check, Bot, Globe, Zap } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { pricingConfig, PricingPlan } from "@/config/pricing";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const { t, language, setLanguage } = useLanguage();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  const calculateSavings = (plan: PricingPlan) => {
    if (!plan.price.monthly || !plan.price.yearly) return 0;
    const yearlyTotal = plan.price.monthly * 12;
    const savings = yearlyTotal - plan.price.yearly;
    return Math.round((savings / yearlyTotal) * 100);
  };
  
  const getHighestSavings = () => {
    return Math.max(...pricingConfig.plans.map(calculateSavings));
  };


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="w-full px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Bot className="w-8 h-8 text-primary" />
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
          <Button asChild>
            <Link href="/dashboard">{t("sidebar.dashboard")}</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:pb-16 lg:pt-32">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
              {t("pricing.title")}
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
              {t("pricing.subtitle")}
            </p>
            <div className="flex justify-center items-center gap-4 mt-8">
              <Label htmlFor="billing-cycle">{t("pricing.monthly")}</Label>
              <Switch
                id="billing-cycle"
                checked={billingCycle === "yearly"}
                onCheckedChange={(checked) => setBillingCycle(checked ? "yearly" : "monthly")}
              />
              <Label htmlFor="billing-cycle" className="flex items-center gap-2">
                {t("pricing.yearly")}
                <span className="text-xs font-semibold bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                  {t("pricing.save_up_to", { percentage: getHighestSavings() })}%
                </span>
              </Label>
            </div>
          </div>
        </section>

        <section className="w-full pb-12">
          <div className="container px-4 md:px-6">
            <Card className="bg-primary/10 border-primary/50 border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Zap className="w-8 h-8 text-primary" />
                  {t("pricing.free_trial.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground">{t("pricing.free_trial.description")}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="w-full pt-12 pb-12 md:pb-24 lg:pb-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {pricingConfig.plans.map((plan, index) => (
                <Card key={plan.id} className={cn("flex flex-col", plan.highlight ? "border-primary border-2 shadow-lg" : "")}>
                  <CardHeader className="relative">
                    {plan.highlight && (
                        <div className="absolute top-0 right-4 -mt-3">
                           <div className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                             {t("pricing.most_popular")}
                           </div>
                        </div>
                    )}
                    <CardTitle>{t(plan.name as any)}</CardTitle>
                    <CardDescription>{t(plan.description as any)}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-6">
                    <div>
                      <span className="text-4xl font-bold">
                        €{billingCycle === "monthly" ? plan.price.monthly : plan.price.yearly}
                      </span>
                      <span className="text-muted-foreground">
                        /{t(billingCycle === "monthly" ? "pricing.month" : "pricing.year" as any)}
                      </span>
                       {billingCycle === 'yearly' && calculateSavings(plan) > 0 && (
                          <div className="text-sm font-semibold text-primary mt-2">
                             {t('pricing.save_now', { percentage: calculateSavings(plan) })}%
                          </div>
                       )}
                    </div>
                    <ul className="space-y-3">
                      {plan.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-2">
                          <Check className="h-5 w-5 text-primary flex-shrink-0" />
                          <span className="text-sm">{t(feature as any)}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">{t("pricing.cta_button")}</Button>
                  </CardFooter>
                </Card>
              ))}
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
