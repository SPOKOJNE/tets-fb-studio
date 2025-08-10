const en = {
  // General
  "error": "Error",
  "success": "Success",
  "cancel": "Cancel",
  "delete": "Delete",
  "uploading": "Uploading...",
  "save_changes": "Save Changes",
  "language": "Language",

  // Sidebar
  "sidebar.dashboard": "Dashboard",
  "sidebar.knowledge_base": "Knowledge Base",
  "sidebar.settings": "Settings",
  "sidebar.build_info": "v1.0.0 - ChatBuilder",
  
  // Knowledge Base Manager
  "knowledge_base.title": "Knowledge Base",
  "knowledge_base.description": "Manage your chatbot's knowledge sources.",
  "knowledge_base.upload_button": "Upload File",
  "knowledge_base.modal_title": "Upload Knowledge Source",
  "knowledge_base.modal_description": "Select a file to add to your knowledge base. Currently, only text files are supported for chat preview.",
  "knowledge_base.file_label": "Knowledge File",
  "knowledge_base.upload_success": "File '{{fileName}}' uploaded successfully.",
  "knowledge_base.delete_success": "File deleted successfully.",
  "knowledge_base.upload_fail": "File upload failed. Please try again.",
  "knowledge_base.text_only_error": "Only text files (.txt) are currently supported.",
  "knowledge_base.text_only_info": "For the best chat preview results, please use plain text files.",
  "knowledge_base.table_name": "Name",
  "knowledge_base.table_type": "Type",
  "knowledge_base.table_size": "Size",
  "knowledge_base.table_actions": "Actions",
  "knowledge_base.no_files": "No files uploaded yet.",

  // Chatbot Preview
  "chatbot_preview.title": "Chatbot Preview",
  "chatbot_preview.placeholder": "Ask your chatbot anything...",
  "chatbot_preview.send": "Send",
  "chatbot_preview.no_knowledge_base": "Please upload a knowledge base file before starting a chat.",
  "chatbot_preview.augmentation_error": "Could not get a response from the AI. Please check your setup.",

  // Deployment Generator
  "deployment_generator.title": "Deploy Chatbot",
  "deployment_generator.description": "Generate code to deploy your chatbot on your website.",
  "deployment_generator.generate_button": "Generate Deployment Code",
  "deployment_generator.modal_title": "Embeddable HTML Snippet",
  "deployment_generator.modal_description": "Copy and paste this snippet into your website's HTML to embed the chatbot.",
  "deployment_generator.copy_button": "Copy code",
  "deployment_generator.copied": "Code copied to clipboard!",

  // LLM Settings
  "llm_settings.title": "LLM Configuration",
  "llm_settings.description": "Manage API keys for your Large Language Models.",
  "llm_settings.api_key_label": "Your API Key",
  "llm_settings.save_success": "API Key saved successfully.",
  "llm_settings.security_note": "Your API key is stored only in your browser's local storage. It is never sent to our servers.",
};

const sk: typeof en = {
  // General
  "error": "Chyba",
  "success": "Úspech",
  "cancel": "Zrušiť",
  "delete": "Odstrániť",
  "uploading": "Nahrávam...",
  "save_changes": "Uložiť zmeny",
  "language": "Jazyk",

  // Sidebar
  "sidebar.dashboard": "Nástenka",
  "sidebar.knowledge_base": "Báza znalostí",
  "sidebar.settings": "Nastavenia",
  "sidebar.build_info": "v1.0.0 - ChatBuilder",

  // Knowledge Base Manager
  "knowledge_base.title": "Báza znalostí",
  "knowledge_base.description": "Spravujte zdroje znalostí vášho chatbota.",
  "knowledge_base.upload_button": "Nahrať súbor",
  "knowledge_base.modal_title": "Nahrať zdroj znalostí",
  "knowledge_base.modal_description": "Vyberte súbor, ktorý chcete pridať do svojej bázy znalostí. Momentálne sú pre náhľad chatu podporované iba textové súbory.",
  "knowledge_base.file_label": "Súbor znalostí",
  "knowledge_base.upload_success": "Súbor '{{fileName}}' bol úspešne nahraný.",
  "knowledge_base.delete_success": "Súbor bol úspešne odstránený.",
  "knowledge_base.upload_fail": "Nahrávanie súboru zlyhalo. Skúste to prosím znova.",
  "knowledge_base.text_only_error": "Momentálne sú podporované iba textové súbory (.txt).",
  "knowledge_base.text_only_info": "Pre najlepšie výsledky v náhľade chatu používajte prosím jednoduché textové súbory.",
  "knowledge_base.table_name": "Názov",
  "knowledge_base.table_type": "Typ",
  "knowledge_base.table_size": "Veľkosť",
  "knowledge_base.table_actions": "Akcie",
  "knowledge_base.no_files": "Zatiaľ neboli nahrané žiadne súbory.",

  // Chatbot Preview
  "chatbot_preview.title": "Náhľad Chatbota",
  "chatbot_preview.placeholder": "Opýtajte sa svojho chatbota čokoľvek...",
  "chatbot_preview.send": "Odoslať",
  "chatbot_preview.no_knowledge_base": "Pred začatím chatu prosím nahrajte súbor do bázy znalostí.",
  "chatbot_preview.augmentation_error": "Nepodarilo sa získať odpoveď od AI. Skontrolujte prosím svoje nastavenia.",

  // Deployment Generator
  "deployment_generator.title": "Nasadiť Chatbota",
  "deployment_generator.description": "Vygenerujte kód na nasadenie vášho chatbota na vašu webstránku.",
  "deployment_generator.generate_button": "Generovať kód nasadenia",
  "deployment_generator.modal_title": "Vložiteľný HTML snippet",
  "deployment_generator.modal_description": "Skopírujte a vložte tento snippet do HTML vašej webstránky, aby ste vložili chatbota.",
  "deployment_generator.copy_button": "Kopírovať kód",
  "deployment_generator.copied": "Kód skopírovaný do schránky!",

  // LLM Settings
  "llm_settings.title": "Konfigurácia LLM",
  "llm_settings.description": "Spravujte API kľúče pre vaše Veľké Jazykové Modely.",
  "llm_settings.api_key_label": "Váš API kľúč",
  "llm_settings.save_success": "API kľúč bol úspešne uložený.",
  "llm_settings.security_note": "Váš API kľúč je uložený iba v lokálnom úložisku vášho prehliadača. Nikdy sa neposiela na naše servery.",
};

export const translations = { en, sk };
export type TranslationKey = keyof typeof en;
