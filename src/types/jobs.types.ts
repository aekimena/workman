type JobOverviewProps = {
  id: string;
  title: string;
  description: string;
  category: string;
  payAmount: number;
  currency: "NGN";
  status: "open" | "closed";
  location: {
    state: string;
    city: string;
    address: string;
    lat: number;
    lng: number;
  };
  poster: {
    id: string;
    name: string;
    rating: number;
    phoneVerified: boolean;
    photoUrl: string;
  };
  preferredTimeWindow: { from: "08:00"; to: "11:00" };
  createdAt: Date;
};

export type { JobOverviewProps };
