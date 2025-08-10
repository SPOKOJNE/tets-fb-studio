
"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { pricingConfig, PricingPlan } from '@/config/pricing';
import { cn } from '@/lib/utils';
import { TranslationKey } from '@/lib/i18n';

type ConfiguratorValues = {
  words: number;
  conversations: number;
  languages: number;
  pdfWord: boolean;
  excelWeb: boolean;
  integrations: boolean;
  voice: boolean;
};

type UserInteractionSource = keyof ConfiguratorValues | null;

const wordSteps = [3000, 10000, 30000, 50000];
const conversationSteps = [300, 1000, 3000, 5000];
const languageSteps = [1, 2, 3, 10];

const getPlanByValues = (values: ConfiguratorValues): PricingPlan => {
    if (values.voice || values.integrations || values.excelWeb || values.words >= 50000 || values.conversations >= 5000 || values.languages >= 10) {
        return pricingConfig.plans[3]; // Premium
    }
    if (values.pdfWord || values.words >= 30000 || values.conversations >= 3000 || values.languages >= 3) {
        return pricingConfig.plans[2]; // Pro
    }
    if (values.words >= 10000 || values.conversations >= 1000 || values.languages >= 2) {
        return pricingConfig.plans[1]; // Medium
    }
    return pricingConfig.plans[0]; // Basic
};

export function PricingConfigurator({ billingCycle }: { billingCycle: 'monthly' | 'yearly' }) {
  const { t } = useLanguage();
  const [values, setValues] = useState<ConfiguratorValues>({
    words: 3000,
    conversations: 300,
    languages: 1,
    pdfWord: false,
    excelWeb: false,
    integrations: false,
    voice: false,
  });
  
  const [recommendedPlan, setRecommendedPlan] = useState<PricingPlan>(pricingConfig.plans[0]);
  const userInteractionSource = useRef<UserInteractionSource>(null);

  const handleValueChange = useCallback((source: keyof ConfiguratorValues, value: any) => {
    userInteractionSource.current = source;
    setValues(prev => ({ ...prev, [source]: value }));
  }, []);

  useEffect(() => {
    const newPlan = getPlanByValues(values);
    setRecommendedPlan(newPlan);
    
    const currentPlanIndex = pricingConfig.plans.findIndex(p => p.id === newPlan.id);
    const previousPlan = getPlanByValues({
        ...values,
        [userInteractionSource.current!]: values[userInteractionSource.current!], 
    });
    const previousPlanIndex = pricingConfig.plans.findIndex(p => p.id === previousPlan.id);

    // Only update other values if the plan has been upgraded by user interaction
    if (currentPlanIndex > previousPlanIndex && userInteractionSource.current) {
        let newValues = { ...values };
        const planFeatures = newPlan.features;

        const syncSlider = (key: 'words' | 'conversations' | 'languages', steps: number[], featureValue: TranslationKey) => {
            const featureString = t(featureValue);
            const requiredValue = parseInt(featureString.replace(/\D/g, ''));
            if (!isNaN(requiredValue) && newValues[key] < requiredValue) {
                newValues[key] = requiredValue;
            } else if (featureString.toLowerCase().includes('unlimited') || featureString.toLowerCase().includes('bez limitu')) {
                newValues[key] = steps[steps.length - 1];
            }
        };

        syncSlider('words', wordSteps, planFeatures.words as TranslationKey);
        syncSlider('conversations', conversationSteps, planFeatures.conversations as TranslationKey);
        syncSlider('languages', languageSteps, planFeatures.languages as TranslationKey);
        
        newValues.pdfWord = planFeatures.pdf === true || planFeatures.word === true;
        newValues.excelWeb = planFeatures.excel === true || planFeatures.web_extract === true;
        newValues.integrations = planFeatures.erp_crm !== false || planFeatures.whatsapp === true;
        newValues.voice = planFeatures.stt === true || planFeatures.tts === true;

        // Prevent chain reaction by setting values directly without triggering another interaction source
        userInteractionSource.current = null;
        setValues(newValues);

    } else if (userInteractionSource.current) {
        // Sync downwards for switches if sliders are moved down
        let newValues = { ...values };
        const planFeatures = newPlan.features;
        newValues.pdfWord = planFeatures.pdf === true || planFeatures.word === true;
        newValues.excelWeb = planFeatures.excel === true || planFeatures.web_extract === true;
        newValues.integrations = planFeatures.erp_crm !== false || planFeatures.whatsapp === true;
        newValues.voice = planFeatures.stt === true || planFeatures.tts === true;
        
        // Only update if there's a change to prevent infinite loops
        if (JSON.stringify(newValues) !== JSON.stringify(values)) {
            userInteractionSource.current = null;
            setValues(newValues);
        }
    }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, t]);

  const formatNumber = (num: number, type: 'words' | 'conversations' | 'languages') => {
    if (type === 'words' && num >= 50000) return t('pricing.values.knowledge_base_premium_short');
    if (type === 'conversations' && num >= 5000) return t('pricing.values.conversations_premium_short');
    if (type === 'languages' && num >= 10) return t('pricing.values.languages_premium_short');
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  const formatPrice = (price: number, separator: string = ' ') => {
    const formattedPrice = price >= 1000 
      ? price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator) 
      : price.toString();
    return `${formattedPrice} €`;
  };
  
  const wordStepIndex = wordSteps.indexOf(values.words);
  const conversationStepIndex = conversationSteps.indexOf(values.conversations);
  const languageStepIndex = languageSteps.indexOf(values.languages);

  return (
    <div className="space-y-6 pt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Sliders */}
        <div className="space-y-8">
            <div>
                <Label htmlFor="words-slider">{t('pricing.features.knowledge_base.words_long')}: <span className="font-bold text-primary">{formatNumber(values.words, 'words')}</span></Label>
                <Slider 
                    id="words-slider" 
                    min={0} 
                    max={wordSteps.length - 1} 
                    step={1} 
                    value={[wordStepIndex]} 
                    onValueChange={(val) => handleValueChange('words', wordSteps[val[0]])} 
                    className="mt-2"
                />
                 <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    {wordSteps.map((step, index) => (
                        <span key={step} className={cn("cursor-pointer flex-1 text-center", wordStepIndex === index && "text-primary font-bold")} onClick={() => handleValueChange('words', step)}>
                           {step === 50000 ? t("pricing.values.knowledge_base_premium_short") : formatNumber(step, 'words')}
                        </span>
                    ))}
                </div>
            </div>
            <div>
                <Label htmlFor="conversations-slider">{t('pricing.features.chatbot_communication.conversations')}: <span className="font-bold text-primary">{formatNumber(values.conversations, 'conversations')}</span></Label>
                <Slider 
                    id="conversations-slider" 
                    min={0} 
                    max={conversationSteps.length - 1} 
                    step={1} 
                    value={[conversationStepIndex]} 
                    onValueChange={(val) => handleValueChange('conversations', conversationSteps[val[0]])} 
                    className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    {conversationSteps.map((step, index) => (
                        <span key={step} className={cn("cursor-pointer flex-1 text-center", conversationStepIndex === index && "text-primary font-bold")} onClick={() => handleValueChange('conversations', step)}>
                           {step === 5000 ? t("pricing.values.conversations_premium_short") : formatNumber(step, 'conversations')}
                        </span>
                    ))}
                </div>
            </div>
            <div>
                <Label htmlFor="languages-slider">{t('pricing.features.chatbot_communication.languages')}: <span className="font-bold text-primary">{formatNumber(values.languages, 'languages')}</span></Label>
                <Slider 
                    id="languages-slider" 
                    min={0} 
                    max={languageSteps.length - 1} 
                    step={1} 
                    value={[languageStepIndex]} 
                    onValueChange={(val) => handleValueChange('languages', languageSteps[val[0]])} 
                    className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    {languageSteps.map((step, index) => (
                        <span key={step} className={cn("cursor-pointer flex-1 text-center", languageStepIndex === index && "text-primary font-bold")} onClick={() => handleValueChange('languages', step)}>
                            {step === 10 ? t("pricing.values.languages_premium_short") : formatNumber(step, 'languages')}
                        </span>
                    ))}
                </div>
            </div>
        </div>
        {/* Switches */}
        <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border bg-secondary/30">
                <Label htmlFor="pdf-word-switch" className="flex-1 text-sm">{t('pricing.configurator.pdf_word_description')}</Label>
                <Switch id="pdf-word-switch" checked={values.pdfWord} onCheckedChange={(checked) => handleValueChange('pdfWord', checked)} />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border bg-secondary/30">
                <Label htmlFor="excel-web-switch" className="flex-1 text-sm">{t('pricing.configurator.excel_web_description')}</Label>
                <Switch id="excel-web-switch" checked={values.excelWeb} onCheckedChange={(checked) => handleValueChange('excelWeb', checked)} />
            </div>
             <div className="flex items-center justify-between p-3 rounded-lg border bg-secondary/30">
                <Label htmlFor="integrations-switch" className="flex-1 text-sm">{t('pricing.configurator.integrations_description')}</Label>
                <Switch id="integrations-switch" checked={values.integrations} onCheckedChange={(checked) => handleValueChange('integrations', checked)} />
            </div>
             <div className="flex items-center justify-between p-3 rounded-lg border bg-secondary/30">
                <Label htmlFor="voice-switch" className="flex-1 text-sm">{t('pricing.configurator.voice_description')}</Label>
                <Switch id="voice-switch" checked={values.voice} onCheckedChange={(checked) => handleValueChange('voice', checked)} />
            </div>
        </div>
      </div>

      <div className="pt-4">
        <Card className={cn("border-2 shadow-lg transition-all", "border-primary shadow-primary/20")}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-primary">{t('pricing.configurator.recommendation_title')}</p>
                    <p className="text-2xl">{t(recommendedPlan.name as TranslationKey)}</p>
                </div>
                 <div className="text-right">
                    <p className="text-2xl font-bold">{formatPrice(billingCycle === 'monthly' ? recommendedPlan.price.monthly : recommendedPlan.price.yearly)}<span className="text-sm font-normal text-muted-foreground">/{t(billingCycle === 'monthly' ? "pricing.month" : "pricing.year")}</span></p>
                    {billingCycle === 'monthly' && recommendedPlan.price.yearly > 0 && (
                         <p className="text-sm font-bold text-muted-foreground">{t('pricing.configurator.yearly_price', { price: formatPrice(recommendedPlan.price.yearly) })}</p>
                    )}
                     {billingCycle === 'yearly' && recommendedPlan.price.monthly > 0 && (
                         <p className="text-sm font-bold text-muted-foreground">{t('pricing.configurator.monthly_price', { price: formatPrice(recommendedPlan.price.monthly) })}</p>
                    )}
                </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground mb-4">{t('pricing.configurator.includes_title')}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span>{t('pricing.configurator.includes_words', {count: formatNumber(values.words, 'words')})}</span>
                </li>
                <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span>{t('pricing.configurator.includes_conversations', {count: formatNumber(values.conversations, 'conversations')})}</span>
                </li>
                <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span>{t('pricing.configurator.includes_languages', {count: formatNumber(values.languages, 'languages')})}</span>
                </li>
                 {values.pdfWord && (
                    <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{t('pricing.configurator.includes_pdf_word')}</span>
                    </li>
                )}
                {values.excelWeb && (
                    <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{t('pricing.configurator.includes_excel_web')}</span>
                    </li>
                )}
                 {values.integrations && (
                    <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{t('pricing.configurator.includes_integrations')}</span>
                    </li>
                )}
                 {values.voice && (
                    <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{t('pricing.configurator.includes_voice')}</span>
                    </li>
                 )}
            </ul>
          </CardContent>
        </Card>
      </div>

       <div className="flex justify-end pt-2">
            <Button size="lg">
                {t('pricing.cta_button')}
                <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
       </div>
    </div>
  );
}
