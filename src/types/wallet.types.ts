export type WalletTransactionProp = {
  id: string;
  type: "earning" | "payment" | "withdrawal";
  amount: number;
  jobTitle: string;
  counterparty: string;
  status: string;
  method: "wallet";
  date: string;
  note: string;
};
