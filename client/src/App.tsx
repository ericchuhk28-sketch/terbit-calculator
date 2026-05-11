import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ScientificCalculator from "./pages/ScientificCalculator";
import MortgageCalculator from "./pages/financial/MortgageCalculator";
import LoanCalculator from "./pages/financial/LoanCalculator";
import CompoundInterestCalculator from "./pages/financial/CompoundInterestCalculator";
import InvestmentCalculator from "./pages/financial/InvestmentCalculator";
import SalaryCalculator from "./pages/financial/SalaryCalculator";
import SalesTaxCalculator from "./pages/financial/SalesTaxCalculator";
import InflationCalculator from "./pages/financial/InflationCalculator";
import BMICalculator from "./pages/health/BMICalculator";
import CalorieCalculator from "./pages/health/CalorieCalculator";
import BodyFatCalculator from "./pages/health/BodyFatCalculator";
import BMRCalculator from "./pages/health/BMRCalculator";
import IdealWeightCalculator from "./pages/health/IdealWeightCalculator";
import FractionCalculator from "./pages/math/FractionCalculator";
import PercentageCalculator from "./pages/math/PercentageCalculator";
import StdDevCalculator from "./pages/math/StdDevCalculator";
import TriangleCalculator from "./pages/math/TriangleCalculator";
import RandomNumberGenerator from "./pages/math/RandomNumberGenerator";
import AgeCalculator from "./pages/datetime/AgeCalculator";
import DateDifferenceCalculator from "./pages/datetime/DateDifferenceCalculator";
import TimeCalculator from "./pages/datetime/TimeCalculator";
import HoursCalculator from "./pages/datetime/HoursCalculator";
import HistoryPage from "./pages/HistoryPage";
import { HistoryProvider } from "./contexts/HistoryContext";
import TotalLandedCostCalculator from "./pages/procurement/TotalLandedCostCalculator";
import ProcurementRoadmap from "./pages/procurement/ProcurementRoadmap";
import FXCalculator from "./pages/financial/FXCalculator";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import AirlineMileageCalculator from "./pages/travel/AirlineMileageCalculator";
import HotelCostCalculator from "./pages/travel/HotelCostCalculator";
import FAQPage from "./pages/FAQPage";
import About from "./pages/About";
import Contact from "./pages/Contact";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/scientific" component={ScientificCalculator} />
      {/* Financial */}
      <Route path="/financial/mortgage" component={MortgageCalculator} />
      <Route path="/financial/loan" component={LoanCalculator} />
      <Route path="/financial/compound-interest" component={CompoundInterestCalculator} />
      <Route path="/financial/investment" component={InvestmentCalculator} />
      <Route path="/financial/salary" component={SalaryCalculator} />
      <Route path="/financial/sales-tax" component={SalesTaxCalculator} />
      <Route path="/financial/inflation" component={InflationCalculator} />
      {/* Health */}
      <Route path="/health/bmi" component={BMICalculator} />
      <Route path="/health/calorie" component={CalorieCalculator} />
      <Route path="/health/body-fat" component={BodyFatCalculator} />
      <Route path="/health/bmr" component={BMRCalculator} />
      <Route path="/health/ideal-weight" component={IdealWeightCalculator} />
      {/* Math */}
      <Route path="/math/fraction" component={FractionCalculator} />
      <Route path="/math/percentage" component={PercentageCalculator} />
      <Route path="/math/std-dev" component={StdDevCalculator} />
      <Route path="/math/triangle" component={TriangleCalculator} />
      <Route path="/math/random" component={RandomNumberGenerator} />
      {/* Date & Time */}
      <Route path="/datetime/age" component={AgeCalculator} />
      <Route path="/datetime/date-difference" component={DateDifferenceCalculator} />
      <Route path="/datetime/time" component={TimeCalculator} />
      <Route path="/datetime/hours" component={HoursCalculator} />
      {/* Procurement */}
      <Route path="/procurement/tlc" component={TotalLandedCostCalculator} />
      <Route path="/procurement/roadmap" component={ProcurementRoadmap} />
      {/* Foreign Exchange */}
      <Route path="/financial/fx" component={FXCalculator} />
      {/* History */}
      <Route path="/history" component={HistoryPage} />
      {/* Travel */}
      <Route path="/travel/airline-mileage" component={AirlineMileageCalculator} />
      <Route path="/travel/hotel-cost" component={HotelCostCalculator} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/terms" component={TermsOfService} />
      <Route path="/faq" component={FAQPage} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <TooltipProvider>
          <HistoryProvider>
            <Toaster />
            <Router />
          </HistoryProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
