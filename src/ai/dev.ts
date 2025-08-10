import { config } from 'dotenv';
config();

import '@/ai/flows/upload-knowledge-base.ts';
import '@/ai/flows/ai-training-fine-tuning.ts';
import '@/ai/flows/reasoning-augmentation.ts';