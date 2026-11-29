interface IPricing {
  _id: string;
  icon: string;
  title: string;
  minPrice: number;
  maxPrice: number;
  isDeleted: boolean;
  createdAt: string; // or Date if you parse it later
  updatedAt: string; // or Date if you parse it later
  __v: number;
}

export type { IPricing };
