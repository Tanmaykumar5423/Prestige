/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


export interface CollectionItem {
  id: string;
  title: string;
  category: string;
  image: string;
  price?: string;
  description: string;
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Section {
  HERO = 'hero',
  MAISON = 'maison',
  COLLECTIONS = 'collections',
  ATELIER = 'atelier',
  AMENITIES = 'amenities',
  CONTACT = 'contact',
}