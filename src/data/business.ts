export const business = {
  name: "Many Construction And Improvements",
  phone: {
    display: "(973) 392-7680",
    href: "tel:+19733927680",
  },
  email: undefined,
  location: "Hillside, New Jersey",
  serviceArea: "Hillside and nearby North Jersey communities",
  reviews: {
    rating: 5,
    count: 27,
  },
  hours: [
    ["Monday", "6:30 AM–7 PM"],
    ["Tuesday", "6:30 AM–7 PM"],
    ["Wednesday", "6:30 AM–7 PM"],
    ["Thursday", "6:30 AM–7 PM"],
    ["Friday", "6:30 AM–7 PM"],
    ["Saturday", "6:30 AM–6 PM"],
    ["Sunday", "Closed"],
  ],
} as const;

export type BusinessHours = (typeof business.hours)[number];
