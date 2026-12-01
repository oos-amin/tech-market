import type { ReactNode } from "react";

export type ChildrenProp = {
  children: React.ReactNode;
};

export type NavLinksType = {
  id: number;
  title: string;
  to: string;
};

export type HeroTypes = {
  icon: ReactNode;
  title: string;
  description: string;
};

export type ProductsItem = {
  id: number | string;
  slug: string;
  brand: string;
  title: string;
  rating: {
    rate: number;
    count: number;
  };
  images: string[];
  price: number;
  discount: number;
  soldCount: number;
  stock: number;
  category: string;
  description: string;
  specifications: {
    key: string;
    value: string;
  }[];
  createdAt: string;
  updatedAt: string;
};
