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

import { TranslationKey } from "@/lib/i18n";

export const pricingConfig: PricingConfig = {
  plans: [
    {
      id: "basic",
      name: "pricing.basic.name",
      description: "pricing.basic.description",
      price: {
        monthly: 29,
        yearly: 329,
      },
      features: [
        "pricing.features.feature1",
        "pricing.features.feature2",
        "pricing.features.feature3",
      ],
    },
    {
      id: "medium",
      name: "pricing.medium.name",
      description: "pricing.medium.description",
      price: {
        monthly: 59,
        yearly: 639,
      },
      features: [
        "pricing.features.feature1",
        "pricing.features.feature2",
        "pricing.features.feature3",
        "pricing.features.feature4",
      ],
      highlight: true,
    },
    {
      id: "plus",
      name: "pricing.plus.name",
      description: "pricing.plus.description",
      price: {
        monthly: 99,
        yearly: 999,
      },
      features: [
        "pricing.features.feature1",
        "pricing.features.feature2",
        "pricing.features.feature3",
        "pricing.features.feature4",
        "pricing.features.feature5",
      ],
    },
    {
      id: "premium",
      name: "pricing.premium.name",
      description: "pricing.premium.description",
      price: {
        monthly: 149,
        yearly: 1429,
      },
      features: [
        "pricing.features.feature1",
        "pricing.features.feature2",
        "pricing.features.feature3",
        "pricing.features.feature4",
        "pricing.features.feature5",
        "pricing.features.feature6",
      ],
    },
  ],
};
