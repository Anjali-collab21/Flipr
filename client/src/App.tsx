import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "@/context/AppContext";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import ManageProjects from "@/pages/admin/ManageProjects";
import ManageClients from "@/pages/admin/ManageClients";
import ViewContacts from "@/pages/admin/ViewContacts";
import ViewSubscribers from "@/pages/admin/ViewSubscribers";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/projects" component={ManageProjects} />
      <Route path="/admin/clients" component={ManageClients} />
      <Route path="/admin/contact" component={ViewContacts} />
      <Route path="/admin/subscribers" component={ViewSubscribers} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppProvider>
          <Toaster />
          <Router />
        </AppProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
