
import { TranslationKey } from "@/lib/i18n";

export type FeatureDisplayConfig = {
  style: 'icons' | 'emojis';
  size: string; // TailwindCSS size classes e.g., 'h-6 w-6'
  emojis: {
    included: string;
    excluded: string;
  };
};

export const featureDisplayConfig: FeatureDisplayConfig = {
  style: 'icons', // 'icons' or 'emojis'
  size: 'h-4 w-4', // e.g., 'h-5 w-5', 'h-6 w-6'
  emojis: {
    included: '😊',
    excluded: '😔'
  }
};

export type SubFeature = {
  id: string;
  name: TranslationKey;
  tooltipKey?: TranslationKey;
}

export type FeatureCategory = {
  id: string;
  name: TranslationKey;
  features: SubFeature[];
  tooltipKey: TranslationKey;
};

export const pricingFeatures: FeatureCategory[] = [
    {
      id: 'knowledge_base',
      name: 'pricing.features.knowledge_base',
      tooltipKey: 'pricing.tooltips.knowledge_base',
      features: [
        { id: 'words', name: 'pricing.features.knowledge_base.words', tooltipKey: 'pricing.tooltips.knowledge_base_words' },
        { id: 'copy_paste', name: 'pricing.features.knowledge_base.copy_paste', tooltipKey: 'pricing.tooltips.knowledge_base_copy_paste' },
        { id: 'txt', name: 'pricing.features.knowledge_base.txt', tooltipKey: 'pricing.tooltips.knowledge_base_txt' },
        { id: 'block_updates', name: 'pricing.features.knowledge_base.block_updates', tooltipKey: 'pricing.tooltips.knowledge_base_block_updates' },
        { id: 'formulation_correction', name: 'pricing.features.knowledge_base.formulation_correction', tooltipKey: 'pricing.tooltips.knowledge_base_formulation_correction' },
        { id: 'anonymization', name: 'pricing.features.knowledge_base.anonymization', tooltipKey: 'pricing.tooltips.knowledge_base_anonymization' },
        { id: 'block_optimization', name: 'pricing.features.knowledge_base.block_optimization', tooltipKey: 'pricing.tooltips.knowledge_base_block_optimization' },
        { id: 'pdf', name: 'pricing.features.knowledge_base.pdf', tooltipKey: 'pricing.tooltips.knowledge_base_pdf' },
        { id: 'word', name: 'pricing.features.knowledge_base.word', tooltipKey: 'pricing.tooltips.knowledge_base_word' },
        { id: 'excel', name: 'pricing.features.knowledge_base.excel', tooltipKey: 'pricing.tooltips.knowledge_base_excel' },
        { id: 'web_extract', name: 'pricing.features.knowledge_base.web_extract', tooltipKey: 'pricing.tooltips.knowledge_base_web_extract' },
      ]
    },
    {
      id: 'chatbot_communication',
      name: 'pricing.features.chatbot_communication',
      tooltipKey: 'pricing.tooltips.chatbot_communication',
      features: [
        { id: 'conversations', name: 'pricing.features.chatbot_communication.conversations', tooltipKey: 'pricing.tooltips.chatbot_communication_conversations' },
        { id: 'personas', name: 'pricing.features.chatbot_communication.personas', tooltipKey: 'pricing.tooltips.chatbot_communication_personas' },
        { id: 'languages', name: 'pricing.features.chatbot_communication.languages', tooltipKey: 'pricing.tooltips.chatbot_communication_languages' },
        { id: 'auto_translate', name: 'pricing.features.chatbot_communication.auto_translate', tooltipKey: 'pricing.tooltips.chatbot_communication_auto_translate' },
        { id: 'stt', name: 'pricing.features.chatbot_communication.stt', tooltipKey: 'pricing.tooltips.chatbot_communication_stt' },
        { id: 'tts', name: 'pricing.features.chatbot_communication.tts', tooltipKey: 'pricing.tooltips.chatbot_communication_tts' },
      ]
    },
    {
      id: 'integration',
      name: 'pricing.features.integration',
      tooltipKey: 'pricing.tooltips.integration',
      features: [
        { id: 'web', name: 'pricing.features.integration.web', tooltipKey: 'pricing.tooltips.integration_web' },
        { id: 'emails', name: 'pricing.features.integration.emails', tooltipKey: 'pricing.tooltips.integration_emails' },
        { id: 'erp_crm', name: 'pricing.features.integration.erp_crm', tooltipKey: 'pricing.tooltips.integration_erp_crm' },
        { id: 'whatsapp', name: 'pricing.features.integration.whatsapp', tooltipKey: 'pricing.tooltips.integration_whatsapp' },
        { id: 'messenger', name: 'pricing.features.integration.messenger', tooltipKey: 'pricing.tooltips.integration_messenger' },
      ]
    },
     {
      id: 'reporting_management',
      name: 'pricing.features.reporting_management',
      tooltipKey: 'pricing.tooltips.reporting_management',
      features: [
        { id: 'usage_graph', name: 'pricing.features.reporting_management.usage_graph', tooltipKey: 'pricing.tooltips.reporting_management.usage_graph' },
        { id: 'conversation_log', name: 'pricing.features.reporting_management.conversation_log', tooltipKey: 'pricing.tooltips.reporting_management.conversation_log' },
        { id: 'full_communication_archive', name: 'pricing.features.reporting_management.full_communication_archive', tooltipKey: 'pricing.tooltips.reporting_management.full_communication_archive' },
        { id: 'customer_ratings', name: 'pricing.features.reporting_management.customer_ratings', tooltipKey: 'pricing.tooltips.reporting_management.customer_ratings' },
      ]
    },
    {
      id: 'support',
      name: 'pricing.features.support',
      tooltipKey: 'pricing.tooltips.support',
      features: [
        { id: 'support_ai', name: 'pricing.features.support.ai', tooltipKey: 'pricing.tooltips.support.ai' },
        { id: 'support_email', name: 'pricing.features.support.email', tooltipKey: 'pricing.tooltips.support.email' },
        { id: 'support_chat', name: 'pricing.features.support.chat', tooltipKey: 'pricing.tooltips.support.chat' },
        { id: 'support_phone', name: 'pricing.features.support.phone', tooltipKey: 'pricing.tooltips.support.phone' },
      ]
    },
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
    [key: string]: TranslationKey | boolean;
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
        words: "pricing.values.knowledge_base_basic",
        copy_paste: true,
        txt: true,
        block_updates: "pricing.values.block_updates_basic",
        formulation_correction: false,
        anonymization: false,
        block_optimization: false,
        pdf: false,
        word: false,
        excel: false,
        web_extract: false,
        conversations: "pricing.values.conversations_basic",
        personas: "pricing.values.personas_basic",
        languages: "pricing.values.languages_basic",
        auto_translate: false,
        stt: false,
        tts: false,
        web: true,
        emails: false,
        erp_crm: false,
        whatsapp: false,
        messenger: false,
        usage_graph: true,
        conversation_log: false,
        full_communication_archive: false,
        customer_ratings: false,
        support_ai: true,
        support_email: false,
        support_chat: false,
        support_phone: false,
      },
    },
    {
      id: "medium",
      name: "pricing.medium.name",
      description: "pricing.medium.description",
      price: {
        monthly: 69,
        yearly: 699,
      },
      features: {
        words: "pricing.values.knowledge_base_medium",
        copy_paste: true,
        txt: true,
        block_updates: "pricing.values.block_updates_medium",
        formulation_correction: true,
        anonymization: true,
        block_optimization: false,
        pdf: true,
        word: false,
        excel: false,
        web_extract: false,
        conversations: "pricing.values.conversations_medium",
        personas: "pricing.values.personas_medium",
        languages: "pricing.values.languages_medium",
        auto_translate: true,
        stt: false,
        tts: false,
        web: true,
        emails: true,
        erp_crm: false,
        whatsapp: false,
        messenger: false,
        usage_graph: true,
        conversation_log: true,
        full_communication_archive: false,
        customer_ratings: false,
        support_ai: true,
        support_email: "pricing.values.support_email_medium",
        support_chat: false,
        support_phone: false,
      },
      highlight: true,
    },
    {
      id: "pro",
      name: "pricing.pro.name",
      description: "pricing.pro.description",
      price: {
        monthly: 139,
        yearly: 1299,
      },
      features: {
        words: "pricing.values.knowledge_base_pro",
        copy_paste: true,
        txt: true,
        block_updates: "pricing.values.block_updates_pro",
        formulation_correction: true,
        anonymization: true,
        block_optimization: true,
        pdf: true,
        word: true,
        excel: false,
        web_extract: false,
        conversations: "pricing.values.conversations_pro",
        personas: "pricing.values.personas_pro",
        languages: "pricing.values.languages_pro",
        auto_translate: true,
        stt: false,
        tts: false,
        web: true,
        emails: true,
        erp_crm: "pricing.values.erp_crm_pro",
        whatsapp: false,
        messenger: false,
        usage_graph: true,
        conversation_log: true,
        full_communication_archive: true,
        customer_ratings: true,
        support_ai: true,
        support_email: "pricing.values.support_email_pro",
        support_chat: true,
        support_phone: false,
      },
    },
    {
      id: "premium",
      name: "pricing.premium.name",
      description: "pricing.premium.description",
      price: {
        monthly: 499,
        yearly: 4199,
      },
      features: {
        words: "pricing.values.knowledge_base_premium",
        copy_paste: true,
        txt: true,
        block_updates: "pricing.values.block_updates_premium",
        formulation_correction: true,
        anonymization: true,
        block_optimization: true,
        pdf: true,
        word: true,
        excel: true,
        web_extract: true,
        conversations: "pricing.values.conversations_premium",
        personas: "pricing.values.personas_premium",
        languages: "pricing.values.languages_premium",
        auto_translate: true,
        stt: true,
        tts: true,
        web: true,
        emails: true,
        erp_crm: "pricing.values.erp_crm_premium",
        whatsapp: true,
        messenger: true,
        usage_graph: true,
        conversation_log: true,
        full_communication_archive: true,
        customer_ratings: true,
        support_ai: true,
        support_email: "pricing.values.support_email_premium",
        support_chat: true,
        support_phone: true,
      },
    },
  ],
};

    