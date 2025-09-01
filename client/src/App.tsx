import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import AccessAdmission from "@/pages/AccessAdmission";
import LabourProfiles from "@/pages/LabourProfiles";
import WhatYouLearn from "@/pages/WhatYouLearn";
import StudyPlan from "@/pages/StudyPlan";
import StudentSupport from "@/pages/StudentSupport";
import TeachingStaff from "@/pages/TeachingStaff";
import Quality from "@/pages/Quality";
import SurveysResults from "@/pages/SurveysResults";
import GraphicInformation from "@/pages/GraphicInformation";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/access-admission" component={AccessAdmission} />
        <Route path="/labour-profiles" component={LabourProfiles} />
        <Route path="/what-you-learn" component={WhatYouLearn} />
        <Route path="/study-plan" component={StudyPlan} />
        <Route path="/student-support" component={StudentSupport} />
        <Route path="/teaching-staff" component={TeachingStaff} />
        <Route path="/quality" component={Quality} />
        <Route path="/surveys-results" component={SurveysResults} />
        <Route path="/graphic-information" component={GraphicInformation} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
