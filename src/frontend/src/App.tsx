import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import QuoteModal from "@/components/QuoteModal";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Home from "@/pages/Home";
import Portfolio from "@/pages/Portfolio";
import Services from "@/pages/Services";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { createContext, useContext, useState } from "react";

// ===== QUOTE CONTEXT =====
const QuoteContext = createContext<{ openQuote: () => void }>({
  openQuote: () => {},
});

export function useQuote() {
  return useContext(QuoteContext);
}

// ===== PAGE WRAPPERS =====
function HomeWrapper() {
  const { openQuote } = useQuote();
  return <Home onOpenQuote={openQuote} />;
}

function AboutWrapper() {
  const { openQuote } = useQuote();
  return <About onOpenQuote={openQuote} />;
}

function ServicesWrapper() {
  const { openQuote } = useQuote();
  return <Services onOpenQuote={openQuote} />;
}

function PortfolioWrapper() {
  return <Portfolio />;
}

function ContactWrapper() {
  return <Contact />;
}

// ===== ROUTES =====
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomeWrapper,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutWrapper,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesWrapper,
});

const portfolioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portfolio",
  component: PortfolioWrapper,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactWrapper,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  servicesRoute,
  portfolioRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ===== ROOT APP =====
function AppShell() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <QuoteContext.Provider value={{ openQuote: () => setQuoteOpen(true) }}>
      <div
        className="min-h-screen flex flex-col"
        style={{ background: "var(--navy-deep)" }}
      >
        <Navbar onOpenQuote={() => setQuoteOpen(true)} />
        <div className="flex-1">
          <RouterProvider router={router} />
        </div>
        <Footer />
        <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      </div>
    </QuoteContext.Provider>
  );
}

export default function App() {
  return <AppShell />;
}
