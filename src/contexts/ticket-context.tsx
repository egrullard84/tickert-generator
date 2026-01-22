import { createContext } from "react";

interface ShowTicket {
  showTicket: boolean;
  setShowTicket: (value:boolean) => void;
}

export const ShowTicketContext = createContext<ShowTicket>({
  showTicket: false,
  setShowTicket: () => {},
});
