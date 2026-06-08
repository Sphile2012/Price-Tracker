import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Events from "@/pages/Events";
import Join from "@/pages/Join";
import Swag from "@/pages/Swag";
import SwagOrder from "@/pages/SwagOrder";
import SwagDelivery from "@/pages/SwagDelivery";
import SwagConfirmation from "@/pages/SwagConfirmation";
import FAQ from "@/pages/FAQ";
import Contact from "@/pages/Contact";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/"                    element={<Home />} />
            <Route path="/about"               element={<About />} />
            <Route path="/events"              element={<Events />} />
            <Route path="/join"                element={<Join />} />
            <Route path="/swag"                element={<Swag />} />
            <Route path="/swag/hoodie"         element={<SwagOrder />} />
            <Route path="/swag/delivery"       element={<SwagDelivery />} />
            <Route path="/swag/confirmation"   element={<SwagConfirmation />} />
            <Route path="/faq"                 element={<FAQ />} />
            <Route path="/contact"             element={<Contact />} />
            {/* Legacy redirects */}
            <Route path="/hoodie"              element={<Navigate to="/swag" replace />} />
            <Route path="/order"               element={<Navigate to="/swag/hoodie" replace />} />
            <Route path="/committee"           element={<Navigate to="/about" replace />} />
            <Route path="*"                    element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
