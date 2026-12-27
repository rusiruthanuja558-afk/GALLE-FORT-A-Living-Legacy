import type {
  GalleryCategory,
  GalleryPhoto,
  InquiryFormInput,
  InquiryValidationResult,
  Language,
  LocalizedText,
  PhotoCredit,
} from '../types';

export function t(value: LocalizedText, lang: Language): string {
  return value[lang] || value.en;
}

export function filterGalleryPhotos(
  photos: GalleryPhoto[],
  category: GalleryCategory,
): GalleryPhoto[] {
  if (category === 'all') {
    return photos;
  }
  return photos.filter((photo) => photo.category === category);
}

export function splitIntoMarqueeTracks(photos: GalleryPhoto[]): {
  topTrack: GalleryPhoto[];
  bottomTrack: GalleryPhoto[];
} {
  const topTrack: GalleryPhoto[] = [];
  const bottomTrack: GalleryPhoto[] = [];
  photos.forEach((photo, index) => {
    if (index % 2 === 0) {
      topTrack.push(photo);
    } else {
      bottomTrack.push(photo);
    }
  });
  return {
    topTrack: topTrack.length > 0 ? topTrack : photos,
    bottomTrack: bottomTrack.length > 0 ? bottomTrack : photos,
  };
}

export function getAdjacentIndex(
  currentIndex: number,
  total: number,
  direction: 1 | -1,
): number {
  if (total <= 0) {
    return -1;
  }
  const next = (currentIndex + direction) % total;
  return next < 0 ? next + total : next;
}

export function getImageSrc(file: string): string {
  return `/images/${file}`;
}

export function getPhotoCredit(
  credits: Record<string, PhotoCredit>,
  file: string,
): PhotoCredit | null {
  return credits[file] ?? null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(input: InquiryFormInput): InquiryValidationResult {
  const errors: InquiryValidationResult['errors'] = {};

  if (!input.name.trim()) {
    errors.name = 'required';
  }

  if (!input.email.trim()) {
    errors.email = 'required';
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'email';
  }

  if (!input.topic.trim()) {
    errors.topic = 'required';
  }

  if (!input.message.trim()) {
    errors.message = 'required';
  } else if (input.message.trim().length < 12) {
    errors.message = 'short';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function hasCompleteTranslation(value: LocalizedText): boolean {
  return value.en.trim().length > 0 && value.si.trim().length > 0;
}
