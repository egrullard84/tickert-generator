import { useContext } from "react";
import { ShowTicketContext } from "../contexts/ticket-context";

export const useTicket = () => {
  const context = useContext(ShowTicketContext);

  if (context === undefined) {
    throw new Error("useTicket debe usarse dentro de ShowTicketProvider");
  }

  return context;
};
