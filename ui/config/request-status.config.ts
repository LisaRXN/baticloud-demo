export interface RequestStatusType {
  status: number;
  name: string;
  color: string;
  bg: string;
}

export const RequestStatusConfig: Record<number, RequestStatusType> = {
  0: {
    status: 0,
    name: "Nouvelle",
    color: "text-myblue1",
    bg: "bg-myblue3",
  },
  1: {
    status: 1,
    name: "En cours",
    color: "text-myorange1",
    bg: "bg-myorange3",
  },
  2: {
    status: 2,
    name: "Traitée",
    color: "text-mygreen1",
    bg: "bg-mygreen3",
  },
  3: {
    status: 2,
    name: "Annulée",
    color: "text-red-500",
    bg: "bg-red-200",
  },
};
