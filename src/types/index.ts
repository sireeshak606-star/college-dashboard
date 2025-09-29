export interface College {
  id: number;
  name: string;
  location: string;
  course: string;
  fee: number;
}

export interface Filters {
  location: string;
  course: string;
  feeMin: number;
  feeMax: number;
  search: string;
}

export type Page = 'home' | 'colleges' | 'reviews' | 'logout';