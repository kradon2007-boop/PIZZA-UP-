import { MenuItem, Review } from '../types';

export const menuItems: MenuItem[] = [
  // --- PIZZAS SAUCE TOMATE ---
  {
    id: 'marguerite',
    name: 'Marguerite',
    descriptionFR: 'Sauce tomate, Mozzarella, Cheddar, Olives.',
    descriptionEN: 'Tomato sauce, Mozzarella, Cheddar, Olives.',
    priceMedium: 500,
    priceLarge: 800,
    priceMega: 1100,
    category: 'pizza-sauce-tomate',
    image: '/src/assets/images/margherita_pizza_1781959063776.jpg',
    isVegetarian: true,
    isBestSeller: true
  },
  {
    id: 'regina',
    name: 'Regina',
    descriptionFR: 'Sauce tomate, mozzarella, cheddar, jambon de dinde, Champignon, olives.',
    descriptionEN: 'Tomato sauce, mozzarella, cheddar, turkey ham, Mushroom, olives.',
    priceMedium: 750,
    priceLarge: 1050,
    priceMega: 1350,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
    isVegetarian: false
  },
  {
    id: 'buffalo',
    name: 'Buffalo',
    descriptionFR: 'Sauce tomate, mozzarella, cheddar, oignons, poivrons, rôti fumé, poulet, olives, sauce bbq.',
    descriptionEN: 'Tomato sauce, mozzarella, cheddar, onions, bell peppers, smoked roast beef, chicken, olives, bbq sauce.',
    priceMedium: 900,
    priceLarge: 1200,
    priceMega: 1500,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60',
    isVegetarian: false,
    isBestSeller: true
  },
  {
    id: 'vegetarienne',
    name: 'Végétarienne',
    descriptionFR: 'Sauce tomate, mozzarella, cheddar, oignons, poivrons, Champignon, courgettes, olives.',
    descriptionEN: 'Tomato sauce, mozzarella, cheddar, onions, bell peppers, Mushroom, zucchini, olives.',
    priceMedium: 700,
    priceLarge: 1000,
    priceMega: 1300,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60',
    isVegetarian: true
  },
  {
    id: 'catalane',
    name: 'Catalane',
    descriptionFR: 'Sauce tomate, mozzarella, cheddar, thon, olives.',
    descriptionEN: 'Tomato sauce, mozzarella, cheddar, tuna, olives.',
    priceMedium: 750,
    priceLarge: 1050,
    priceMega: 1350,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1571066811602-71683a3f680d?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'oranaise',
    name: 'Oranaise',
    descriptionFR: 'Sauce tomate, mozzarella, cheddar, oignons, poivrons, merguez, olive vert.',
    descriptionEN: 'Tomato sauce, mozzarella, cheddar, onions, bell peppers, merguez sausage, green olives.',
    priceMedium: 800,
    priceLarge: 1100,
    priceMega: 1400,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60',
    isSpicy: true,
    isBestSeller: true
  },
  {
    id: 'texmex',
    name: 'Tex Mex',
    descriptionFR: 'Sauce tomate, mozzarella, cheddar, oignons, poivrons, V.Hachée, maïs, olives.',
    descriptionEN: 'Tomato sauce, mozzarella, cheddar, onions, bell peppers, Minced beef, corn, olives.',
    priceMedium: 900,
    priceLarge: 1200,
    priceMega: 1500,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'chickenpepperoni',
    name: 'Chicken Pepperoni',
    descriptionFR: 'Sauce tomate, mozzarella, Cheddar, poulet, saucisson, pepperoni, olives.',
    descriptionEN: 'Tomato sauce, mozzarella, Cheddar, chicken, salami, pepperoni, olives.',
    priceMedium: 900,
    priceLarge: 1200,
    priceMega: 1500,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'carnivore',
    name: 'Carnivore',
    descriptionFR: 'Sauce tomate, mozzarella, cheddar, poulet, v.hachée, merguez, rôti fumé.',
    descriptionEN: 'Tomato sauce, mozzarella, cheddar, chicken, minced beef, merguez sausage, smoked roast.',
    priceMedium: 1100,
    priceLarge: 1450,
    priceMega: 1850,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'pepperoniclassique',
    name: 'Pepperoni Classique',
    descriptionFR: 'Sauce tomate, mozzarella, Cheddar, saucisson, pepperoni.',
    descriptionEN: 'Tomato sauce, mozzarella, Cheddar, salami, pepperoni.',
    priceMedium: 1000,
    priceLarge: 1350,
    priceMega: 1700,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'vhacheechampignon',
    name: 'V.Hachée & Champignon',
    descriptionFR: 'Sauce tomate, mozzarella, Cheddar, v.hachée, Champignon, frais.',
    descriptionEN: 'Tomato sauce, mozzarella, Cheddar, minced beef, fresh mushroom.',
    priceMedium: 950,
    priceLarge: 1300,
    priceMega: 1650,
    category: 'pizza-sauce-tomate',
    image: 'https://images.unsplash.com/photo-1571066811602-71683a3f680d?w=500&auto=format&fit=crop&q=60'
  },

  // --- PIZZAS SAUCE BLANCHE ---
  {
    id: 'flamme',
    name: 'Flamme',
    descriptionFR: 'Sauce blanche, mozzarella, cheddar, jambon de dinde, camembert.',
    descriptionEN: 'White sauce, mozzarella, cheddar, turkey ham, camembert.',
    priceMedium: 800,
    priceLarge: 1100,
    priceMega: 1400,
    category: 'pizza-sauce-blanche',
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'quatre-fromages',
    name: '4 Fromages',
    descriptionFR: 'Sauce blanche, mozzarella, cheddar, Gouda, camembert.',
    descriptionEN: 'White sauce, mozzarella, cheddar, Gouda, camembert.',
    priceMedium: 900,
    priceLarge: 1200,
    priceMega: 1500,
    category: 'pizza-sauce-blanche',
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?w=500&auto=format&fit=crop&q=60',
    isVegetarian: true,
    isBestSeller: true
  },
  {
    id: 'norvegienne',
    name: 'Norvégienne',
    descriptionFR: 'Sauce blanche, mozzarella, Cheddar, saumon fumé, olives.',
    descriptionEN: 'White sauce, mozzarella, Cheddar, smoked salmon, olives.',
    priceMedium: 1100,
    priceLarge: 1450,
    priceMega: 1850,
    category: 'pizza-sauce-blanche',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'seafood',
    name: 'Sea Food',
    descriptionFR: 'Sauce blanche, mozzarella, Cheddar, crevettes, surimi, olive.',
    descriptionEN: 'White sauce, mozzarella, Cheddar, shrimps, surimi, olives.',
    priceMedium: 1100,
    priceLarge: 1450,
    priceMega: 1850,
    category: 'pizza-sauce-blanche',
    image: 'https://images.unsplash.com/photo-1571066811602-71683a3f680d?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'chickensupreme',
    name: 'Chicken Suprême',
    descriptionFR: 'Sauce blanche, mozzarella, Cheddar, poulet, au miel.',
    descriptionEN: 'White sauce, mozzarella, Cheddar, chicken, with honey.',
    priceMedium: 900,
    priceLarge: 1200,
    priceMega: 1500,
    category: 'pizza-sauce-blanche',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60'
  },

  // --- BURGERS ---
  {
    id: 'beef',
    name: 'Beef',
    descriptionFR: 'Steak haché, gouda, salade, tomate, oignons, sauce maison.',
    descriptionEN: 'Minced beef patty, gouda, salad, tomato, onions, house sauce.',
    priceMedium: 500,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
    isBestSeller: true
  },
  {
    id: 'burgerchicken',
    name: 'Burger Chicken',
    descriptionFR: 'Tenders, gouda, salade, tomate, sauce maison.',
    descriptionEN: 'Chicken tenders, gouda, salad, tomato, house sauce.',
    priceMedium: 500,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'doublebeef',
    name: 'Double Beef',
    descriptionFR: 'Steak haché haché, gouda, salade, tomate, oignons, sauce maison.',
    descriptionEN: 'Double minced beef patty, gouda, salad, tomato, onions, house sauce.',
    priceMedium: 700,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'mix',
    name: 'Mix',
    descriptionFR: 'Steak haché, chicken tenders, gouda, salade, tomate, sauce maison.',
    descriptionEN: 'Minced beef patty, chicken tenders, gouda, salad, tomato, house sauce.',
    priceMedium: 750,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&auto=format&fit=crop&q=60'
  },

  // --- SALADES ---
  {
    id: 'saladecrudite',
    name: 'Salade Crudité',
    descriptionFR: 'Thon, maïs, betterave, carottes, œuf, salade verte.',
    descriptionEN: 'Tuna, corn, beetroot, carrots, egg, green salad.',
    priceMedium: 400,
    category: 'salades',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'salademacedoine',
    name: 'Salade Macédoine',
    descriptionFR: 'Pommes de terre, carottes, petits pois, maïs, œuf, salade verte.',
    descriptionEN: 'Potatoes, carrots, peas, corn, egg, green salad.',
    priceMedium: 400,
    category: 'salades',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'saladecesar',
    name: 'Salade Cesar',
    descriptionFR: 'Salade, tomates, poulet, gouda, œuf, maïs, croûton.',
    descriptionEN: 'Salad, tomatoes, chicken, gouda, egg, corn, crouton.',
    priceMedium: 550,
    category: 'salades',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&auto=format&fit=crop&q=60',
    isBestSeller: true
  },

  // --- DESSERTS & SIDES ---
  {
    id: 'tenders3',
    name: 'Tenders (3 pièces)',
    descriptionFR: '3 morceaux de poulet tenders croustillants.',
    descriptionEN: '3 pieces of crispy chicken tenders.',
    priceMedium: 450,
    category: 'desserts-sides',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'tenders5',
    name: 'Tenders (5 pièces)',
    descriptionFR: '5 morceaux de poulet tenders croustillants.',
    descriptionEN: '5 pieces of crispy chicken tenders.',
    priceMedium: 650,
    category: 'desserts-sides',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'friteboisson',
    name: 'Frite et Boisson',
    descriptionFR: 'Combo frites croustillantes et boisson rafraîchissante.',
    descriptionEN: 'Combo of crispy french fries and refreshing beverage.',
    priceMedium: 250,
    category: 'desserts-sides',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60'
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    author: 'Nad HR',
    rating: 5,
    date: 'Il y a 2 mois',
    textFR: 'Vaut vraiment chaque pas, chaque minute passée ici et chaque bouchée... Personnel super sympa et cool, service rapide, tout est très propre avec une magnifique ambiance !',
    textEN: 'Definitely worth each step, every minute spent here and every bite ... Cool friendly staff, fast service, everything is clean and lovely vibe',
    orderType: 'Dine-in',
    isLocalGuide: false,
    reviewsCount: 3,
    photosCount: 5
  },
  {
    id: 'rev-2',
    author: 'Okba Boh',
    rating: 5,
    date: 'Il y a 2 mois',
    textFR: 'La pâte est tout simplement faite au paradis 🤌 La légèreté absolue de la croûte, les ingrédients au top. Service super chaleureux. Recommandé à 100% !',
    textEN: 'The dough is made from heaven 🤌 The lightness of the crust, pure quality toppings. Warm and professional service. 100% recommended!',
    orderType: 'Dine-in',
    isLocalGuide: false,
    reviewsCount: 2,
    photosCount: 0
  },
  {
    id: 'rev-3',
    author: 'Hamam Abdessamed Daas',
    rating: 5,
    date: 'Il y a 1 mois',
    textFR: 'Hautement recommandé ! Service sur place impeccable, pizzas copieuses, croustillantes et délicieuses. Akid Lotfi a maintenant son haut lieu de la Pizza.',
    textEN: 'Highly recommended! Impeccable dine-in service, generous, crispy, and delicious pizzas. Akid Lotfi now has its top pizza destination.',
    orderType: 'Dine-in',
    isLocalGuide: true,
    reviewsCount: 58,
    photosCount: 23
  },
  {
    id: 'rev-4',
    author: 'Amine Ben',
    rating: 4,
    date: 'Il y a 3 semaines',
    textFR: 'Une très bonne découverte à Oran. J\'ai pris la Poulet Boursin et c\'est un régal. Le fromage est de très bonne qualité. Temps d\'attente correct vu le monde.',
    textEN: 'A wonderful discovery in Oran. I ordered the Chicken Boursin and it was delightful. The cheese is of very high quality. Reasonable waiting time given how busy it is.',
    orderType: 'Takeaway',
    isLocalGuide: false,
    reviewsCount: 5,
    photosCount: 1
  }
];
