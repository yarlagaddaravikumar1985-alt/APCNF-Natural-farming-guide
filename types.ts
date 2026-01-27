
import type { ComponentType } from 'react';

export type Language = 'en' | 'te' | 'hi';

export type View = 'home' | 'learn' | 'myCrops' | 'inputs' | 'pests' | 'soil' | 'community' | 'settings' | 'ask';

export interface NavItem {
  id: View;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

export interface LearnItem {
  name: string;
  teluguName: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
}

export interface Ingredient {
  name: string;
  quantity: string;
}

export interface PreparationStep {
  title: string;
  description: string;
}

export interface Preparation {
  id: string;
  name: string;
  description: string;
  ingredients: Ingredient[];
  steps: PreparationStep[];
}

export interface FarmingStep {
    title: string;
    details: string;
}

export interface FarmingPhase {
    title: string;
    steps: FarmingStep[];
    teachingPoints?: string[]; 
}

export interface Crop {
    id: string;
    name: string;
    teluguName: string;
    icon: ComponentType<{ className?: string }>;
    phases: FarmingPhase[];
}

export interface InfoCardData {
    icon: ComponentType<{ className?: string }>;
    title: string;
    mainText: string;
    points: string[];
}

export interface ImagePart {
  data: string; // base64 encoded
  mimeType: string;
}

export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  location: string;
}

export interface User {
  name: string;
  email: string;
  mobile: string;
}
