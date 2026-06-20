export type Language = 'FR' | 'EN';

export interface MenuItem {
  id: string;
  name: string;
  descriptionFR: string;
  descriptionEN: string;
  priceMedium: number; // in DZD, or base price for non-pizza items
  priceLarge?: number; // in DZD (optional)
  priceMega?: number; // in DZD (optional)
  category: 'pizza-sauce-tomate' | 'pizza-sauce-blanche' | 'burgers' | 'salades' | 'desserts-sides';
  image: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isBestSeller?: boolean;
}

export interface CustomizationOptions {
  size: 'Medium' | 'Large' | 'Mega';
  crust: 'Classique' | 'Fine' | 'Épaisse' | 'Fromage Coulant';
  extraCheese: boolean;
  extraOlives: boolean;
  extraMushrooms: boolean;
  extraOnion: boolean;
}

export interface CartItem {
  id: string; // unique item instance id in cart
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  customization: CustomizationOptions;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  textFR: string;
  textEN: string;
  orderType?: 'Dine-in' | 'Takeaway' | 'Delivery';
  isLocalGuide?: boolean;
  photosCount?: number;
  reviewsCount?: number;
}
