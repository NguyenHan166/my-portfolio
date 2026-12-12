import { AVATAR_IMAGE } from './profile';
import type { GalleryItem, TrackItem } from './types';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'photo-1',
    image: '/images/photo-1.jpg',
    objectPosition: '50% 62%',
    title: { vi: 'Tôi của 1 năm trước 😂', en: 'Me 1 year ago 😂' },
    caption: { vi: 'Tôi của 1 năm trước 😂', en: 'Me 1 year ago 😂' },
    mode: 'PORTRAIT',
  },
  {
    id: 'photo-2',
    image: '/images/photo-2.jpg',
    objectPosition: '55% 70%',
    title: { vi: 'Nhìn xa xăm đồ 😎', en: 'Staring into the distance 😎' },
    caption: { vi: 'Nhìn xa xăm đồ 😎', en: 'Staring into the distance 😎' },
    mode: 'PHOTO',
  },
  {
    id: 'photo-3',
    image: '/images/photo-3.jpg',
    objectPosition: '50% 45%',
    title: { vi: 'Tẻ tâu mới lớn 😜', en: 'Young & carefree 😜' },
    caption: { vi: 'Tẻ tâu mới lớn 😜', en: 'Young & carefree 😜' },
    mode: 'SELFIE',
  },
];

export const INSPIRATION_TRACKS: TrackItem[] = [
  {
    id: 'track-1',
    title: 'Midnight Coding',
    artist: 'Lo-Fi Focus Session',
    cover: AVATAR_IMAGE,
  },
  {
    id: 'track-2',
    title: 'Quiet Systems',
    artist: 'Deep Work Ambient',
    cover: AVATAR_IMAGE,
  },
  {
    id: 'track-3',
    title: 'Hải Anh Rain',
    artist: 'Late Night Vinyl',
    cover: AVATAR_IMAGE,
  },
];
