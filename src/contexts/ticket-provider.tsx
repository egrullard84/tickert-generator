import { useState, type ReactNode } from "react";
import { ShowTicketContext } from "./ticket-context";

interface ShowTicketProviderProps {
  children: ReactNode;
}

export const ShowTicketProvider = ({ children }: ShowTicketProviderProps) => {
  const [showTicket, setShowTicketState] = useState(false);

  const setShowTicket = () => {
    setShowTicketState((prev) => !prev);
  };

  return (
    <ShowTicketContext.Provider value={{ showTicket, setShowTicket }}>
      {children}
    </ShowTicketContext.Provider>
  );
};