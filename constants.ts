import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic Silk Shirt',
    price: 1250,
    description: 'A timeless silhouette crafted from 100% mulberry silk.',
    category: 'Women',
    image: 'https://scontent.xx.fbcdn.net/v/t1.15752-9/673893953_1482071550375895_2756624805506104638_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=9f807c&_nc_ohc=AQoN5x8r49UQ7kNvwERefOd&_nc_oc=Adrbih969qxRm-2Oj2innbEdEgu67sEAHoChZOd91fBHs7pH3ri4b9TRyrS0-kG-949bWZ40GSHg3ZO9mpzb42mj&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AGC71eLRIDUuIW-DK0qdoNeY-z3zgHylt9EqPJrzqppsA&oe=6A08EE63',
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true
  },
  {
    id: '2',
    name: 'Tailored Linen Trousers',
    price: 950,
    description: 'Breathable European linen with a sharp, tapered fit.',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800',
    sizes: ['30', '32', '34', '36'],
    isBestSeller: true
  },
  {
    id: '3',
    name: 'Minimalist Leather Tote',
    price: 2500,
    description: 'Full-grain vachetta leather that patinas beautifully over time.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1584917665893-422fdbcbb5e1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Cashmere Crewneck',
    price: 1800,
    description: 'Ultra-soft grade A cashmere from the Mongolian highlands.',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800',
    sizes: ['S', 'M', 'L', 'XL'],
    reviews: [
      { id: 'r1', userName: 'Ahmed M.', rating: 5, comment: 'خامة ممتازة جداً ومقاس مظبوط.', date: '2024-03-15' },
      { id: 'r2', userName: 'Sarah L.', rating: 4, comment: 'The material is lovely, very soft.', date: '2024-03-20' }
    ]
  },
  {
    id: '5',
    name: 'Zebra zip gray',
    price: 1100,
    description: 'Architectural lines met with fluid draping.',
    category: 'Women',
    image: 'https://scontent.xx.fbcdn.net/v/t1.15752-9/668530051_3870154466623096_3399238648353489307_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=110&ccb=1-7&_nc_sid=9f807c&_nc_ohc=k_0wL5kPc5EQ7kNvwFl-b9B&_nc_oc=AdplvFpQ-INWUfyCEWGn9uSes2RUD7I1n9OaypYyQv9g6n--ty7zokb41Ya69CiOwCHACLotp7s_KCdQijD-W1NH&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.xx&_nc_ss=7a32e&oh=03_Q7cD5AFX0aIYrqUfZk6r_4aQPocNXD4PANBxFile8cbKU8IWmw&oe=6A08EC98',
    sizes: ['XS', 'S', 'M', 'L'],
    isNew: true
  },
  {
    id: '6',
    name: 'Zebra zip white',
    price: 1100,
    description: 'Intricate patterns inspired by traditional motifs.',
    category: 'Women',
    image: 'https://scontent.faly2-1.fna.fbcdn.net/v/t1.15752-9/670145896_1271663688281680_605084282518179668_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=101&ccb=1-7&_nc_sid=9f807c&_nc_ohc=3F1RpM4B1EcQ7kNvwEFBvA1&_nc_oc=AdrvqfbmztNYTUdUfxKO8W0EyXFE159ClLUhcGutC66JFllSz9AfXITU-SjHGSDan_8&_nc_zt=23&_nc_ht=scontent.faly2-1.fna&_nc_ss=7a2a8&oh=03_Q7cD5AGrn6TDICBQrXbJdlFC2HdwoGxVqZAZNGR9If-BZoSTzA&oe=6A08D813',
    sizes: ['S', 'M', 'L', 'XL'],
    isBestSeller: true
  },
  {
    id: '7',
    name: '27 Knit Sweater',
    price: 750,
    originalPrice: 1200,
    description: 'A premium turquoise knit sweater featuring a unique textured finish and bold numbering.',
    category: 'Women',
    image: 'https://scontent-hbe1-1.xx.fbcdn.net/v/t1.15752-9/668530051_26430737099943010_6072971989608965530_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=106&ccb=1-7&_nc_sid=9f807c&_nc_ohc=HomG7SvBHkEQ7kNvwFax6qg&_nc_oc=AdqneIcQcnB6oNeQvSahvEmqmjGFtAggprEh5R_kfiXQCh2RY4tgnRGxgZQeb-9DVQE&_nc_zt=23&_nc_ht=scontent-hbe1-1.xx&_nc_ss=7a2a8&oh=03_Q7cD5AH09Q2rJWqxfvwu6mdDlPqq3g6JZywXkb-MBqckz5g3yQ&oe=6A08D15D',
    sizes: ['S', 'M', 'L', 'XL'],
    reviews: [
      { id: 'r3', userName: 'Omar K.', rating: 5, comment: 'ستايل عالمي وسعر لقطة.', date: '2024-04-10' }
    ]
  },
  {
    id: '8',
    name: 'Cotton Blend Shorts',
    price: 450,
    description: 'Perfect for casual summer days, soft and breathable.',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800',
    sizes: ['S', 'M', 'L']
  },
  {
    id: '9',
    name: 'Urban Cargo Shorts',
    price: 550,
    description: 'Utility meets style with multiple pockets and durable fabric.',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&q=80&w=800',
    sizes: ['M', 'L', 'XL']
  },
  {
    id: '10',
    name: 'Linen Summer Shorts',
    price: 500,
    description: 'Elevated simplicity in pure lightweight linen.',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800',
    sizes: ['S', 'M', 'L']
  }
];
