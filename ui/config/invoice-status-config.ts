export interface InvoiceStatusType {
  status: number;
  name: string;
  text: string;
  color: string;
  bg: string;
  bgDark: string;
}

export const InvoiceStatusConfig: Record<number, InvoiceStatusType> = {
  0: {
    status: 0,
    name: "draft",
    text: "Brouillon",
    color: "text-white",
    bg: "bg-zinc-400",
    bgDark: "bg-zinc-400",
  },
  1: {
    status: 0,
    name: "sent",
    color: "text-white",
    text: "Envoyée",
    bg: "bg-mypurple2/90",
    bgDark: "bg-mypurple2",
  },
  2: {
    status: 1,
    name: "overdue",
    text: "En retard",
    color: "text-white",
    bg: "bg-myorange1",
    bgDark: "bg-myorange1",
  },
  3: {
    status: 3,
    name: "paid",
    text: "Payée",
    color: "text-white",
    bg: "bg-mygreen1",
    bgDark: "bg-mygreen1",
  },
  4: {
    status: 4,
    name: "cancelled",
    text: "Annulée",
    color: "text-white",
    bg: "bg-red-500",
    bgDark: "bg-red-500",
  },
  5: {
    status: 5,
    name: "partially_paid",
    text: "Partielle",
    color: "text-white",
    bg: "bg-teal-400",
    bgDark: "bg-teal-500",
  },
  6: {
    status: 6,
    name: "written_off",
    text: "Perdue",
    color: "text-white",
    bg: "bg-red-500",
    bgDark: "bg-red-500",
  },
};
