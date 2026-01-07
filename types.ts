
export interface Plan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  features: string[];
  isPopular?: boolean;
  checkoutUrl: string;
}

export interface SaleNotification {
  id: string;
  name: string;
  location: string;
  plan: string;
  timestamp: Date;
}

export enum ModalType {
  NONE,
  UPGRADE
}