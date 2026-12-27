import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ARCHITECTURAL_LAYERS,
  GALLERY_PHOTOS,
  HERO_FACTS,
  LANDMARKS,
  PHOTO_CREDITS,
  SECTION_LINKS,
  TIMELINE_EVENTS,
  TRAVEL_TIPS,
  UI_COPY,
  WALKING_STOPS,
} from '../data/content';
import {
  filterGalleryPhotos,
  getAdjacentIndex,
  getImageSrc,
  hasCompleteTranslation,
  splitIntoMarqueeTracks,
  t,
  validateInquiry,
} from './heritage';

test('t() resolves English and Sinhala text correctly', () => {
  assert.equal(t({ en: 'Galle Fort', si: 'ගාලු කොටුව' }, 'en'), 'Galle Fort');
  assert.equal(t({ en: 'Galle Fort', si: 'ගාලු කොටුව' }, 'si'), 'ගාලු කොටුව');
});

test('all 12 core sections exist in navigation index with bilingual labels', () => {
  assert.equal(SECTION_LINKS.length, 12);
  for (const section of SECTION_LINKS) {
    assert.equal(
      hasCompleteTranslation(section.label),
      true,
      `Missing translation for section ${section.id}`,
    );
  }
});

test('all UI copy and heritage data arrays have complete EN and SI translations', () => {
  for (const [key, value] of Object.entries(UI_COPY)) {
    assert.equal(hasCompleteTranslation(value), true, `Missing UI_COPY translation: ${key}`);
  }
  for (const fact of HERO_FACTS) {
    assert.equal(hasCompleteTranslation(fact.label), true);
  }
  for (const ev of TIMELINE_EVENTS) {
    assert.equal(hasCompleteTranslation(ev.era), true);
    assert.equal(hasCompleteTranslation(ev.title), true);
    assert.equal(hasCompleteTranslation(ev.description), true);
  }
  for (const layer of ARCHITECTURAL_LAYERS) {
    assert.equal(hasCompleteTranslation(layer.title), true);
    assert.equal(hasCompleteTranslation(layer.summary), true);
    assert.equal(hasCompleteTranslation(layer.detail), true);
  }
  for (const lm of LANDMARKS) {
    assert.equal(hasCompleteTranslation(lm.title), true);
    assert.equal(hasCompleteTranslation(lm.subtitle), true);
    assert.equal(hasCompleteTranslation(lm.description), true);
  }
  for (const photo of GALLERY_PHOTOS) {
    assert.equal(hasCompleteTranslation(photo.title), true);
    assert.equal(hasCompleteTranslation(photo.caption), true);
    assert.equal(hasCompleteTranslation(photo.location), true);
  }
  for (const tip of TRAVEL_TIPS) {
    assert.equal(hasCompleteTranslation(tip.title), true);
    assert.equal(hasCompleteTranslation(tip.detail), true);
  }
  for (const stop of WALKING_STOPS) {
    assert.equal(hasCompleteTranslation(stop.name), true);
    assert.equal(hasCompleteTranslation(stop.note), true);
  }
});

test('every referenced real photograph exists on disk and has Wikimedia Commons attribution', () => {
  const referencedFiles = new Set<string>([
    ...GALLERY_PHOTOS.map((p) => p.file),
    ...TIMELINE_EVENTS.map((e) => e.photo),
    ...ARCHITECTURAL_LAYERS.map((a) => a.photo),
    ...LANDMARKS.map((l) => l.photo),
  ]);

  assert.ok(referencedFiles.size >= 20);
  for (const file of referencedFiles) {
    const credit = PHOTO_CREDITS[file];
    assert.ok(credit, `Missing credit for ${file}`);
    assert.ok(credit.sourceUrl.startsWith('https://commons.wikimedia.org/'), `Invalid source URL for ${file}`);
    assert.ok(credit.author.length > 0, `Missing author for ${file}`);
    assert.ok(credit.license.length > 0, `Missing license for ${file}`);

    const diskPath = path.resolve(process.cwd(), 'public/images', file);
    assert.equal(fs.existsSync(diskPath), true, `Missing image file on disk: ${diskPath}`);
    assert.equal(getImageSrc(file), `/images/${file}`);
  }
});

test('filterGalleryPhotos filters by category cleanly and preserves all for all', () => {
  assert.equal(filterGalleryPhotos(GALLERY_PHOTOS, 'all').length, GALLERY_PHOTOS.length);
  const sunset = filterGalleryPhotos(GALLERY_PHOTOS, 'sunset');
  assert.ok(sunset.length >= 2);
  assert.ok(sunset.every((p) => p.category === 'sunset'));
  const aerial = filterGalleryPhotos(GALLERY_PHOTOS, 'aerial');
  assert.ok(aerial.length >= 2);
  assert.ok(aerial.every((p) => p.category === 'aerial'));
});

test('splitIntoMarqueeTracks balances alternating gallery rows', () => {
  const { topTrack, bottomTrack } = splitIntoMarqueeTracks(GALLERY_PHOTOS);
  assert.equal(topTrack.length + bottomTrack.length, GALLERY_PHOTOS.length);
  assert.ok(Math.abs(topTrack.length - bottomTrack.length) <= 1);
});

test('getAdjacentIndex wraps cleanly forward and backward', () => {
  assert.equal(getAdjacentIndex(0, 5, -1), 4);
  assert.equal(getAdjacentIndex(4, 5, 1), 0);
  assert.equal(getAdjacentIndex(2, 5, 1), 3);
  assert.equal(getAdjacentIndex(0, 0, 1), -1);
});

test('validateInquiry catches missing fields, invalid email, and short message', () => {
  const bad = validateInquiry({ name: '', email: 'invalid', topic: '', message: 'hi' });
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.name, 'required');
  assert.equal(bad.errors.email, 'email');
  assert.equal(bad.errors.topic, 'required');
  assert.equal(bad.errors.message, 'short');

  const good = validateInquiry({
    name: 'Nimal Silva',
    email: 'nimal@example.com',
    topic: 'Heritage Walk & Planning',
    message: 'Could you recommend the best morning route along the ramparts?',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});
