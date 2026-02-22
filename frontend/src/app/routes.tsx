import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { Home } from "./pages/Home";
import { Features } from "./pages/Features";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { ResidentDashboard } from "./pages/resident/Dashboard";
import { ResidentMeals } from "./pages/resident/Meals";
import { ResidentMedical } from "./pages/resident/Medical";
import { ResidentPreferences } from "./pages/resident/Preferences";
import { StaffDashboard } from "./pages/staff/Dashboard";
import { StaffInventory } from "./pages/staff/Inventory";
import { StaffReports } from "./pages/staff/Reports";
import { StaffResidents } from "./pages/staff/Residents";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,   // ⚠ change Component → element
    children: [
      { index: true, element: <Home /> },
      { path: "features", element: <Features /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
    ],
  },
  {
    path: "/resident",
    element: <DashboardLayout role="resident" />,
    children: [
      { path: "dashboard", element: <ResidentDashboard /> },
      { path: "meals", element: <ResidentMeals /> },
      { path: "medical", element: <ResidentMedical /> },
      { path: "preferences", element: <ResidentPreferences /> },
    ],
  },
  {
    path: "/staff",
    element: <DashboardLayout role="staff" />,
    children: [
      { path: "dashboard", element: <StaffDashboard /> },
      { path: "inventory", element: <StaffInventory /> },
      { path: "reports", element: <StaffReports /> },
      { path: "residents", element: <StaffResidents /> },
    ],
  },
]);