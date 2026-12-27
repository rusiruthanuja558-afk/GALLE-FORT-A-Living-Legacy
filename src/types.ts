export type Language = 'en' | 'si';

export interface LocalizedText {
  en: string;
  si: string;
}

export interface PhotoCredit {
  file: string;
  commonsTitle: string;
  author: string;
  license: string;
  sourceUrl: string;
  description: string;
  originalWidth: number;
  originalHeight: number;
}

export type GalleryCategory =
  | 'all'
  | 'aerial'
  | 'landmarks'
  | 'ramparts'
  | 'architecture'
  | 'streets'
  | 'sunset';

export interface GalleryPhoto {
  id: string;
  file: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
  yearNote?: string;
}

export interface SectionLink {
  id: string;
  number: string;
  label: LocalizedText;
}

export interface TimelineEvent {
  year: string;
  era: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  photo: string;
}

export interface ArchitecturalLayer {
  id: string;
  number: string;
  title: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
  photo: string;
}

export interface LandmarkItem {
  id: string;
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlight: LocalizedText;
  photo: string;
  altPhoto?: string;
}

export interface TravelTip {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
  meta: LocalizedText;
}

export interface WalkingStop {
  id: string;
  step: string;
  name: LocalizedText;
  duration: LocalizedText;
  note: LocalizedText;
  sectionId: string;
}

export interface InquiryFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, 'required' | 'email' | 'short'>>;
}
