"use client";

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { KeyRound, Info } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from '@/hooks/use-language';

const API_KEY_STORAGE_KEY = 'chatbuilder-api-key';

export function LlmSettings() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    const storedApiKey = localStorage.getItem(API_KEY_STORAGE_KEY);
    if (storedApiKey) {
      setApiKey(storedApiKey);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem(API_KEY_STORAGE_KEY, apiKey);
    toast({
      title: t('success'),
      description: t('llm_settings.save_success'),
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('llm_settings.title')}</CardTitle>
        <CardDescription>{t('llm_settings.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="api-key">
            <KeyRound className="inline-block mr-2 h-4 w-4" />
            {t('llm_settings.api_key_label')}
          </Label>
          <Input 
            id="api-key" 
            type="password"
            placeholder="******************" 
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
        </div>
        <p className="text-xs text-muted-foreground flex items-start gap-1.5">
          <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
          {t('llm_settings.security_note')}
        </p>
      </CardContent>
      <CardFooter className="border-t px-6 py-4">
        <Button onClick={handleSave}>{t('save_changes')}</Button>
      </CardFooter>
    </Card>
  );
}
