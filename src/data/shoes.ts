export type Shoe = {
  id: 'blue' | 'red' | 'green' | 'yellow';
  name: string;
  description: string;
  colorName: string;
  alt: string;
  imageBase: string;
  bgColor: string;
  dotColor: string;
  shadowColor: string;
};

export const shoes: Shoe[] = [
  {
    id: 'blue',
    name: 'JORDAN',
    description:
      'A bold blue edition built for the city. Premium leather, cushioned comfort and a silhouette that never goes out of style.',
    colorName: 'royal blue',
    alt: 'Air Jordan 1 high-top sneaker in royal blue, white and black',
    imageBase: '/images/shoes/jordan1-blue',
    bgColor: '#2147E8',
    dotColor: '#2147E8',
    shadowColor: '#0B1951',
  },
  {
    id: 'red',
    name: 'JORDAN',
    description:
      'A fiery red take on a legend. Made to stand out with soft cushioning and a durable leather upper that keeps its shape.',
    colorName: 'red',
    alt: 'Air Jordan 1 high-top sneaker in red, white and black',
    imageBase: '/images/shoes/jordan1-red',
    bgColor: '#D1202F',
    dotColor: '#D1202F',
    shadowColor: '#490B10',
  },
  {
    id: 'green',
    name: 'JORDAN',
    description:
      'A fresh green colourway for everyday wear. Classic lines, reliable grip and all-day comfort for every step you take.',
    colorName: 'green',
    alt: 'Air Jordan 1 high-top sneaker in green, white and black',
    imageBase: '/images/shoes/jordan1-green',
    bgColor: '#0B6B3A',
    dotColor: '#0B6B3A',
    shadowColor: '#042514',
  },
  {
    id: 'yellow',
    name: 'JORDAN',
    description:
      'A golden-yellow edition with a bold look. Premium leather, cushioned comfort and a classic silhouette built to stand out.',
    colorName: 'yellow',
    alt: 'Air Jordan 1 high-top sneaker in yellow, white and black',
    imageBase: '/images/shoes/jordan1-yellow',
    bgColor: '#7C5E00',
    dotColor: '#F2B705',
    shadowColor: '#2E2200',
  },
];
