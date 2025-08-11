
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Check, Bot, Globe, Zap, X, Info, Settings2, User, LogOut, LayoutDashboard } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { pricingConfig, PricingPlan, pricingFeatures, featureDisplayConfig, SubFeature } from "@/config/pricing";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, TooltipArrow } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { TranslationKey } from "@/lib/i18n";
import { PricingConfigurator } from "@/components/pricing-configurator";
import { useAuth } from "@/context/auth-context";


export default function PricingPage() {
  const { t, language, setLanguage } = useLanguage();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  const { user, signOut } = useAuth();

  const calculateSavings = (plan: PricingPlan) => {
    if (!plan.price.monthly || !plan.price.yearly) return 0;
    const yearlyTotal = plan.price.monthly * 12;
    const savings = yearlyTotal - plan.price.yearly;
    return Math.round((savings / yearlyTotal) * 100);
  };
  
  const getHighestSavings = () => {
    return Math.max(...pricingConfig.plans.map(calculateSavings));
  };

  const renderFeatureValue = (featureId: string, value: TranslationKey | boolean) => {
    if (typeof value === 'boolean') {
      if (featureDisplayConfig.style === 'emojis') {
        const emoji = value ? featureDisplayConfig.emojis.included : featureDisplayConfig.emojis.excluded;
        return <span className={cn(featureDisplayConfig.size, 'flex items-center justify-center', !value && 'opacity-50')}>{emoji}</span>;
      }
      // Default to icons
      return value 
        ? <Check className={cn("text-primary", featureDisplayConfig.size)} /> 
        : <X className={cn("text-muted-foreground", featureDisplayConfig.size)} />;
    }

    if (featureId === 'erp_crm' && (value === 'pricing.values.erp_crm_pro' || value === 'pricing.values.erp_crm_premium')) {
      return (
        <div className="flex items-center gap-1.5">
          <span>{t(value)}</span>
          <InfoTooltip text="pricing.values.yearly_payment_tooltip" />
        </div>
      );
    }
    
    return t(value);
  }

  const formatPrice = (price: number, separator: string = ' ') => {
    const formattedPrice = price >= 1000 
      ? price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator) 
      : price.toString();
    return `${formattedPrice} €`;
  };

  const InfoTooltip = ({ text, subFeature }: { text: TranslationKey | undefined, subFeature?: SubFeature }) => {
    const tooltipText = text || subFeature?.tooltipKey;
    if (!tooltipText) return null;
    return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Info className="h-3.5 w-3.5 text-primary/70 cursor-pointer" />
      </TooltipTrigger>
      <TooltipContent side="right" className="max-w-[250px] bg-tooltip-bg border-primary/30 text-foreground text-xs font-normal">
        <p>{t(tooltipText)}</p>
        <TooltipArrow className="fill-tooltip-bg" width={16} height={8} />
      </TooltipContent>
    </Tooltip>
  )};

  return (
    <TooltipProvider>
    <div className="flex flex-col min-h-screen bg-background">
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
        <section className="w-full py-12">
          <div className="container px-4 md:px-6">
            <Card className="bg-primary/20 border-primary/50 border-2 shadow-lg">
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

        <section className="w-full py-8 md:py-12 lg:py-16">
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
             <div className="mt-8">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button size="lg" variant="outline" className="bg-primary/10 border-primary/30 hover:bg-primary/20">
                            <Settings2 className="mr-2 h-5 w-5" />
                            {t("pricing.configurator.cta_button")}
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>{t("pricing.configurator.modal_title")}</DialogTitle>
                            <DialogDescription>{t("pricing.configurator.modal_description")}</DialogDescription>
                        </DialogHeader>
                        <PricingConfigurator billingCycle={billingCycle} />
                    </DialogContent>
                </Dialog>
            </div>
          </div>
        </section>

        <section className="w-full pb-12 md:pb-24 lg:pb-32">
          <div className="container px-4 md:px-6">
            <div className="border rounded-lg overflow-hidden">
                 <div className="grid grid-cols-1 md:grid-cols-5 border-t">
                    <div className="hidden md:block h-8"></div>
                     {pricingConfig.plans.map((plan, index) => (
                        <div key={`${plan.id}-popular-tag`} className={cn("h-8 flex justify-center items-center pt-2", plan.highlight && "bg-primary/5", index > 0 && "md:border-l")}>
                            {plan.highlight && (
                                <div className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                                    {t("pricing.most_popular")}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5">
                    {/* Empty cell for spacing */}
                    <div className="hidden md:block"></div>
                    {/* Plan Headers */}
                    {pricingConfig.plans.map((plan) => (
                        <div key={`${plan.id}-header`} className={cn("p-4 text-center border-b md:border-b-0 md:border-l", plan.highlight && "bg-primary/5")}>
                            <h3 className="text-xl font-bold">{t(plan.name)}</h3>
                            <p className="text-sm text-muted-foreground mt-1 h-10">{t(plan.description)}</p>
                             <div className="mt-4">
                                <span className="text-4xl font-bold">
                                {formatPrice(billingCycle === "monthly" ? plan.price.monthly : plan.price.yearly)}
                                </span>
                                <span className="text-muted-foreground">
                                /{t(billingCycle === "monthly" ? "pricing.month" : "pricing.year")}
                                </span>
                                {billingCycle === 'yearly' && calculateSavings(plan) > 0 && (
                                    <div className="text-sm font-semibold text-primary mt-2">
                                        {t('pricing.save_now', { percentage: calculateSavings(plan) })}%
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Features Table Body */}
                {pricingFeatures.map((category) => (
                    <div key={category.id}>
                        {/* Category Header */}
                        <div className="grid grid-cols-1 md:grid-cols-5 border-t">
                             <div className="h-10 bg-secondary/50 flex items-center gap-2 p-2 font-bold text-sm">
                                {t(category.name)}
                                <InfoTooltip text={category.tooltipKey} />
                             </div>
                             {pricingConfig.plans.map(plan => (
                                 <div key={`${plan.id}-${category.id}`} className={cn("hidden md:block h-10 bg-secondary/50 border-l", plan.highlight && "bg-primary/5")}></div>
                             ))}
                        </div>
                        {/* Features */}
                        {category.features.map((feature: SubFeature) => (
                           <div key={feature.id} className="grid grid-cols-1 md:grid-cols-5 border-t">
                                <div className="min-h-[2rem] flex items-center gap-2 font-semibold text-xs p-2 text-muted-foreground/80">
                                  {t(feature.name)}
                                  <InfoTooltip text={undefined} subFeature={feature} />
                                </div>
                                {pricingConfig.plans.map(plan => (
                                    <div key={`${plan.id}-${feature.id}`} className={cn("min-h-[2rem] flex justify-center items-center p-2 border-t md:border-t-0 md:border-l text-sm", plan.highlight && "bg-primary/5")}>
                                      <span className="md:hidden font-semibold mr-2">{t(feature.name)}: </span>
                                      {renderFeatureValue(feature.id, plan.features[feature.id])}
                                    </div>
                                ))}
                           </div>
                        ))}
                    </div>
                ))}

                 {/* Footer/CTA */}
                 <div className="grid grid-cols-1 md:grid-cols-5 border-t">
                     <div className="hidden md:block"></div>
                     {pricingConfig.plans.map(plan => (
                        <div key={`${plan.id}-footer`} className={cn("p-4 flex justify-center items-center border-t md:border-t-0 md:border-l", plan.highlight && "bg-primary/5")}>
                             <Button className="w-full">{t("pricing.cta_button")}</Button>
                        </div>
                     ))}
                 </div>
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
    </TooltipProvider>
  );
}
