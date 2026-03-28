import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route } from 'react-router-dom';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatedRoutes } from "@/components/AnimatedRoutes";
import { PageTransition } from "@/components/PageTransition";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import PuzzleGame from "./pages/PuzzleGame";
import NotFound from "./pages/NotFound";

/**
 * Configure TanStack Query client with optimized defaults
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data considered fresh for 1 minute
      staleTime: 60 * 1000,
      // Cache data for 5 minutes
      gcTime: 5 * 60 * 1000,
      // Retry failed requests once
      retry: 1,
      // Don't refetch on window focus by default
      refetchOnWindowFocus: false,
      // Don't refetch on reconnect by default
      refetchOnReconnect: false,
    },
    mutations: {
      // Retry failed mutations once
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <Header />
          <main className="flex-1">
            <AnimatedRoutes>
              <Route path="/" data-genie-key="Home" data-genie-title="首页" element={<PageTransition transition="slide-up"><Index /></PageTransition>} />
              <Route path="/about" data-genie-key="About" data-genie-title="关于我们" element={<PageTransition transition="slide-up"><About /></PageTransition>} />
              <Route path="/services" data-genie-key="Services" data-genie-title="产品服务" element={<PageTransition transition="slide-up"><Services /></PageTransition>} />
              <Route path="/contact" data-genie-key="Contact" data-genie-title="联系我们" element={<PageTransition transition="slide-up"><Contact /></PageTransition>} />
              <Route path="/puzzle" data-genie-key="PuzzleGame" data-genie-title="拼图游戏" element={<PageTransition transition="slide-up"><PuzzleGame /></PageTransition>} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" data-genie-key="NotFound" data-genie-title="Not Found" element={<PageTransition transition="fade"><NotFound /></PageTransition>} />
            </AnimatedRoutes>
          </main>
          <Footer />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App
