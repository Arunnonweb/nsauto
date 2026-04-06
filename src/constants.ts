export const RE_IMAGES = [
  "https://www.royalenfield.com/content/dam/royal-enfield-revamp/motorcycles/home/webp/goan-classic-350.webp",
  "https://www.royalenfield.com/content/dam/royal-enfield-revamp/legacy-since-1901/1901.webp",
  "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/bullet-650/loader/loader-db1.png",
  "https://www.royalenfield.com/content/dam/royal-enfield/bullet/lazyloader/new-logo-01.webp",
  "https://www.royalenfield.com/content/dam/royal-enfield/bullet/gallery/thumbnail/new/gallery-thumbnail-1.webp",
  "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/continental-gt/banner/new/gallery/gallery-6.jpg",
  "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/continental-gt/banner/new/gallery/gallery-4.jpg",
  "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/continental-gt/banner/new/gallery/gallery-2.jpg"
];

export const getRandomREImage = () => RE_IMAGES[Math.floor(Math.random() * RE_IMAGES.length)];
