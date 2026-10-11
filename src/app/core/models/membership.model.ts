
export interface Membership {
  id: number;
  memberId: number;
  membershipPlanId: number;

  // Membership plan details
  planName: string;
  planPrice: number;
  durationInDays: number;

  // Membership dates and status
  purchaseDate: string;
  startDate: string;
  endDate: string;
  status: string;
}