
import { TranslationKey } from "@/lib/i12n";

export type Feature = {
  id: 'knowledge_base' | 'conversations' | 'support' | 'integration';
  name: TranslationKey;
};

export const pricingFeatures: Feature[] = [
    { id: 'knowledge_base', name: 'pricing.features.knowledge_base' },
    { id: 'conversations', name: 'pricing.features.conversations' },
    { id: 'support', name: 'pricing.features.support' },
    { id: 'integration', name: 'pricing.features.integration' },
];

export type PricingPlan = {
  id: string;
  name: TranslationKey;
  description: TranslationKey;
  price: {
    monthly: number;
    yearly: number;
  };
  features: {
    [key in Feature['id']]: TranslationKey | boolean;
  };
  highlight?: boolean;
};

export type PricingConfig = {
  plans: PricingPlan[];
};

export const pricingConfig: PricingConfig = {
  plans: [
    {
      id: "basic",
      name: "pricing.basic.name",
      description: "pricing.basic.description",
      price: {
        monthly: 29,
        yearly: 309,
      },
      features: {
        knowledge_base: "pricing.values.knowledge_base_basic",
        conversations: "pricing.values.conversations_basic",
        support: "pricing.values.support_community",
        integration: false
      },
    },
    {
      id: "medium",
      name: "pricing.medium.name",
      description: "pricing.medium.description",
      price: {
        monthly: 59,
        yearly: 599,
      },
      features: {
        knowledge_base: "pricing.values.knowledge_base_medium",
        conversations: "pricing.values.conversations_medium",
        support: "pricing.values.support_priority",
        integration: false
      },
      highlight: true,
    },
    {
      id: "pro",
      name: "pricing.pro.name",
      description: "pricing.pro.description",
      price: {
        monthly: 99,
        yearly: 949,
      },
      features: {
        knowledge_base: "pricing.values.knowledge_base_pro",
        conversations: "pricing.values.conversations_pro",
        support: "pricing.values.support_priority",
        integration: false
      },
    },
    {
      id: "premium",
      name: "pricing.premium.name",
      description: "pricing.premium.description",
      price: {
        monthly: 149,
        yearly: 1339,
      },
      features: {
        knowledge_base: "pricing.values.knowledge_base_premium",
        conversations: "pricing.values.conversations_premium",
        support: "pricing.values.support_priority",
        integration: true
      },
    },
  ],
};
