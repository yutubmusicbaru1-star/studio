export type Transaction = {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description:string;
  date: string;
};

export type Category = {
  id: string;
  name: string;
};
