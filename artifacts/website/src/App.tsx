import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route as WouterRoute, Switch, Router as WouterRouter, Redirect } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Dashboard from '@/pages/Dashboard';
import Services from '@/pages/services';
import HowItWorks from '@/pages/HowItWorks';
import Ecosystem from '@/pages/Ecosystem';
import Network from '@/pages/Network';
import Store, { Orders, Seller } from '@/pages/store';
import { Visa, VisaRequest } from '@/pages/visa';

const queryClient = new QueryClient();
const to = (path: string) => () => <Redirect to={path} />;

function Router() {
  return (
    <Switch>
      <WouterRoute path="/" component={Home} />
      <WouterRoute path="/services" component={Services} />
      <WouterRoute path="/about" component={About} />
      <WouterRoute path="/contact" component={Contact} />
      <WouterRoute path="/store" component={Store} />
      {['/shop', '/products', '/product/:id', '/cart', '/checkout'].map((p) => <WouterRoute key={p} path={p}>{to('/store')}</WouterRoute>)}
      <WouterRoute path="/orders" component={Orders} />
      <WouterRoute path="/seller" component={Seller} />
      <WouterRoute path="/visa" component={Visa} />
      <WouterRoute path="/visa/request" component={VisaRequest} />
      <WouterRoute path="/appointments">{to('/visa#appointments')}</WouterRoute>
      <WouterRoute path="/how-it-works" component={HowItWorks} />
      <WouterRoute path="/ecosystem" component={Ecosystem} />
      <WouterRoute path="/network" component={Network} />
      <WouterRoute path="/login" component={Login} />
      <WouterRoute path="/register" component={Register} />
      <WouterRoute path="/dashboard">{() => <Dashboard />}</WouterRoute>
      <WouterRoute path="/dashboard/:area">{(p) => <Dashboard area={p.area} />}</WouterRoute>
      <WouterRoute component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
