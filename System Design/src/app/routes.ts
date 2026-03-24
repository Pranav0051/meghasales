import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { AdminDashboard } from "./pages/AdminDashboard";
import { StaffPanel } from "./pages/StaffPanel";
import { DistributorPanel } from "./pages/DistributorPanel";
import { PricingManagement } from "./pages/PricingManagement";
import { StockManagement } from "./pages/StockManagement";
import { PendingPayments } from "./pages/PendingPayments";
import { ManageStaff } from "./pages/ManageStaff";
import { ManageShops } from "./pages/ManageShops";
import { DesignSystemShowcase } from "./pages/DesignSystemShowcase";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/design-system",
    Component: DesignSystemShowcase,
  },
  {
    path: "/admin",
    Component: AdminDashboard,
  },
  {
    path: "/admin/pricing",
    Component: PricingManagement,
  },
  {
    path: "/admin/stock",
    Component: StockManagement,
  },
  {
    path: "/admin/payments",
    Component: PendingPayments,
  },
  {
    path: "/admin/staff",
    Component: ManageStaff,
  },
  {
    path: "/admin/shops",
    Component: ManageShops,
  },
  {
    path: "/staff",
    Component: StaffPanel,
  },
  {
    path: "/distributor",
    Component: DistributorPanel,
  },
]);