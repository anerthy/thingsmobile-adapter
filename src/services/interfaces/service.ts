export interface Service {
  id: string;
  provider: Provider;
  serviceType: ServiceType;
  account: Account;
  pendingBills: PendingBill[];
  summary: Summary;
}

export interface Account {
  number: string;
  holder: Holder;
  referenceCodes: ReferenceCode[];
}

export interface Holder {
  name: string;
}

export interface ReferenceCode {
  type: string;
  value: string;
}

export interface PendingBill {
  period: ServiceType;
  amount: TotalAmountDue;
  dueDate: Date;
  status: string;
  paymentMethod: ServiceType;
}

export interface TotalAmountDue {
  value: number;
  currency: string;
}

export interface ServiceType {
  code: string;
  description: string;
}

export interface Provider {
  code: string;
  companyCode: string;
}

export interface Summary {
  totalPendingBills: number;
  totalOverdueBills: number;
  totalAmountDue: TotalAmountDue;
  totalLatePaymentFees: TotalAmountDue;
  nextDueDate: Date;
  serviceType: string;
}
