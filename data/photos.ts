export interface PhotoItem {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly location: string;
  readonly caption: string;
  readonly objectPosition: string;
}

export const SOLO_PORTRAITS: readonly PhotoItem[] = [
  {
    id: 'solo-granada',
    src: '/images/photos/solo-granada.webp',
    alt: 'Kunal Sinha smiling outdoors in Granada, Spain',
    location: 'Granada, Spain',
    caption: 'Granada, Spain',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'solo-tokyo',
    src: '/images/photos/solo-tokyo.webp',
    alt: 'Kunal Sinha in Tokyo at night',
    location: 'Tokyo, Japan',
    caption: 'Tokyo, Japan',
    objectPosition: 'object-[68%_18%]',
  },
  {
    id: 'solo-boston',
    src: '/images/photos/solo-boston.webp',
    alt: 'Kunal Sinha on Boston Harbor with the city skyline behind',
    location: 'Boston Harbor',
    caption: 'Boston Harbor, MA',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'solo-kyoto',
    src: '/images/photos/solo-kyoto.webp',
    alt: 'Kunal Sinha in the Arashiyama Bamboo Grove in Kyoto',
    location: 'Arashiyama, Kyoto',
    caption: 'Arashiyama Bamboo Grove, Kyoto',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'solo-hakone',
    src: '/images/photos/solo-hakone.webp',
    alt: 'Kunal Sinha standing before the Torii gate on Lake Ashi in Hakone',
    location: 'Lake Ashi, Hakone',
    caption: 'Hakone Shrine, Lake Ashi',
    objectPosition: 'object-[50%_50%]',
  },
];

export const GALLERY_PHOTOS: readonly PhotoItem[] = [
  {
    id: 'gallery-tokyo',
    src: '/images/photos/gallery-tokyo.webp',
    alt: 'Kunal and Lydia walking through Shibuya at dusk in Tokyo',
    location: 'Tokyo, Japan',
    caption: 'Walking through Shibuya at dusk with Lydia',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'gallery-granada',
    src: '/images/photos/gallery-granada.webp',
    alt: 'Kunal and Lydia celebrating their engagement in Granada, Spain',
    location: 'Granada, Spain',
    caption: 'Getting engaged in Granada',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'gallery-machu-picchu',
    src: '/images/photos/gallery-machu-picchu.webp',
    alt: 'Kunal and Lydia overlooking Machu Picchu in Peru',
    location: 'Machu Picchu, Peru',
    caption: 'Early morning above the valley',
    objectPosition: 'object-[50%_32%]',
  },
  {
    id: 'gallery-santorini',
    src: '/images/photos/gallery-santorini.webp',
    alt: 'Kunal and Lydia at golden hour in Santorini, Greece',
    location: 'Santorini, Greece',
    caption: 'Late afternoon over the caldera',
    objectPosition: 'object-[50%_24%]',
  },
];
