/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface JourneyCard {
  id: string;
  year: string;
  title: string;
  caption: string;
  image: string; // URL or generated image path
}

export interface ItineraryItem {
  id: string;
  date: string;
  timeSlot: string; // e.g. "EVENING", "MORNING"
  title: string;
  subtitle: string;
  description?: string;
  dressCode: {
    men: string;
    women: string;
  };
  amenities: string[];
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export type MusicTheme = 'opening' | 'story' | 'celebration' | 'finale';
