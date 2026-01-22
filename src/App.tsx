import MainLayout from "./components/layouts/main-layout";
import TicketFormPage from "./components/ticket-form-page/ticket-form-page";
import ConfirmationPage from "./components/confirmation-page/confirmation-page";
import { useTicket } from "./hooks/use-ticket";

function App() {
  const { showTicket } = useTicket();
  return (
    <MainLayout>
      <main className="max-w-3xl mx-auto">{showTicket ? <ConfirmationPage /> : <TicketFormPage />}</main>
    </MainLayout>
  );
}

export default App;
