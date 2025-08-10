export type PricingPlan = {
  id: string;
  name: TranslationKey;
  description: TranslationKey;
  price: {
    monthly: number;
    yearly: number;
  };
  features: TranslationKey[];
  highlight?: boolean;
};

export type PricingConfig = {
  plans: PricingPlan[];
};

import { TranslationKey } from "@/lib/i12n";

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
      features: [
        "pricing.features.knowledge_base_basic",
        "pricing.features.conversations_basic",
        "pricing.features.support_community",
      ],
    },
    {
      id: "medium",
      name: "pricing.medium.name",
      description: "pricing.medium.description",
      price: {
        monthly: 59,
        yearly: 599,
      },
      features: [
        "pricing.features.knowledge_base_medium",
        "pricing.features.conversations_medium",
        "pricing.features.support_priority",
      ],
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
      features: [
        "pricing.features.knowledge_base_pro",
        "pricing.features.conversations_pro",
        "pricing.features.support_priority",
      ],
    },
    {
      id: "premium",
      name: "pricing.premium.name",
      description: "pricing.premium.description",
      price: {
        monthly: 149,
        yearly: 1339,
      },
      features: [
        "pricing.features.knowledge_base_premium",
        "pricing.features.conversations_premium",
        "pricing.features.support_priority",
        "pricing.features.integration_custom",
      ],
    },
  ],
};
