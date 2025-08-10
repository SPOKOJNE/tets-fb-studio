"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Check, Copy, Bot } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from '@/hooks/use-language';

const deploymentCode = `<!-- Add this to the <head> of your HTML file -->
<style>
  #chat-widget-container {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 1000;
  }
  /* Add more styles for your chatbot here */
</style>

<!-- Add this where you want the chatbot to appear -->
<div id="chat-widget-container">
  <!-- Your chatbot UI will be rendered here -->
  <p>Chatbot loading...</p>
</div>

<!-- Add this script tag before the closing </body> tag -->
<script>
  // Your chatbot initialization logic goes here
  document.addEventListener('DOMContentLoaded', () => {
    const chatContainer = document.getElementById('chat-widget-container');
    chatContainer.innerHTML = '<h1>Hello from your Chatbot!</h1>';
    console.log('Chatbot initialized!');
  });
</script>
`;

export function DeploymentGenerator() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(deploymentCode);
    setHasCopied(true);
    toast({ title: t('deployment_generator.copied') });
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('deployment_generator.title')}</CardTitle>
        <CardDescription>{t('deployment_generator.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full">
              <Bot className="mr-2 h-4 w-4" />
              {t('deployment_generator.generate_button')}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{t('deployment_generator.modal_title')}</DialogTitle>
              <DialogDescription>{t('deployment_generator.modal_description')}</DialogDescription>
            </DialogHeader>
            <div className="relative mt-4">
              <pre className="bg-muted rounded-md p-4 text-sm overflow-x-auto">
                <code className="text-muted-foreground">{deploymentCode}</code>
              </pre>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 right-2 h-8 w-8"
                onClick={copyToClipboard}
              >
                {hasCopied ? (
                  <Check className="h-4 w-4 text-primary" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span className="sr-only">{t('deployment_generator.copy_button')}</span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
