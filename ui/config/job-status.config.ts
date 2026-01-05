export interface JobStatusType {
  status: number;
  name: string;
  text: string;
  color: string;
  bg: string;
  bgDark: string;
}

export const JobStatusConfig: Record<number, JobStatusType> = {
  0: {
    status: 0,
    name: "DRAFT",
    text: "Brouillon",
    color: "text-white",
    bg: "bg-zinc-400",
    bgDark: "bg-zinc-400",
  },
  1: {
    status: 0,
    name: "IN_PROGRESS",
    color: "text-white",
    text: "En cours",
    bg: "bg-mypurple2/90",
    bgDark: "bg-mypurple2",
  },
  2: {
    status: 1,
    name: "SCHEDULED",
    text: "A venir",
    color: "text-white",
    bg: "bg-myorange1",
    bgDark: "bg-myorange1",
  },
  3: {
    status: 3,
    name: "COMPLETED",
    text: "Terminé",
    color: "text-white",
    bg: "bg-mygreen1",
    bgDark: "bg-mygreen1",
  },
  4: {
    status: 4,
    name: "CANCELLED",
    text: "Annulé",
    color: "text-red-500",
    bg: "bg-red-200",
    bgDark: "bg-red-500",
  },
    5: {
    status: 5,
    name: "DRAFT",
    text: "Brouillon",
    color: "text-white",
    bg: "bg-mygreen1",
    bgDark: "bg-mygreen1",
  },
    6: {
    status: 5,
    name: "APPROVED",
    text: "Accepté",
    color: "text-white",
    bg: "bg-mygreen1",
    bgDark: "bg-mygreen1",
  },
  7: {
    status: 6,
    name: "SENT",
    text: "Envoyé",
    color: "text-white",
    bg: "bg-mypurple2/90",
    bgDark: "bg-mypurple2",
  },
  8: {
    status: 7,
    name: "REJECTED",
    text: "Refusé",
    color: "text-white",
    bg: "bg-red-500",
    bgDark: "bg-red-500",
  },
  9: {
    status: 8,
    name: "EXPIRED",
    text: "Expiré",
    color: "text-white",
    bg: "bg-myorange1",
    bgDark: "bg-myorange1",
  },
  10: {
    status: 9,
    name: "CONVERTED",
    text: "Converti",
    color: "text-white",
    bg: "bg-mygreen1",
    bgDark: "bg-mygreen1",
  },

};
