//* ------------------ICONS------------------
import dashboardLogo from "/images/dashboard-logo/dashboard.svg";
import techniciansLogo from "/images/dashboard-logo/technicians.svg";
import orderLogo from "/images/dashboard-logo/order.svg";
import earningLogo from "/images/dashboard-logo/earning.svg";
import adminLogo from "/images/dashboard-logo/admin.svg";
import locationLogo from "/images/dashboard-logo/location.svg";

//* ------------------IMPORT COMPONENTS------------------
import AdminDashboard from "../pages/Admin/AdminDashboard";
import Notifications from "../pages/Common/Notifications";
import AdminAllTechnicians from "../pages/Admin/AdminTechnicians/AdminAllTechnicians";
import AdminAllTechniciansRequest from "../pages/Admin/AdminTechnicians/AdminAllTechniciansRequest";
import AdminAllCustomerManagement from "../pages/Admin/AdminAllCustomerManagement";
import AdminAllCustomerManagementDetails from "../pages/Admin/AdminAllCustomerManagementDetails";
import AdminManagePrices from "../pages/Admin/AdminManagePrices";
import AdminAllAdminsManagement from "../pages/Admin/AdminAllAdminsManagement";
import AdminManageLocation from "../pages/Admin/AdminManageLocation";

export const adminPaths = [
  {
    path: "dashboard",
    element: <AdminDashboard />,
    key: "dashboard",
    name: "Dashboard",
    icon: dashboardLogo,
  },
  {
    key: "technicians",
    name: "Technicians",
    icon: techniciansLogo,
    children: [
      {
        key: "all-technicians",
        path: "technicians/all-technicians",
        element: <AdminAllTechnicians />,
        name: "All Technicians",
        icon: <span>&#8226;</span>,
      },
      {
        key: "technicians-request",
        path: "technicians/technicians-request",
        name: "Technicians Request",
        icon: <span>&#8226;</span>,
        element: <AdminAllTechniciansRequest />,
      },
    ],
  },
  {
    path: "customer-management",
    element: <AdminAllCustomerManagement />,
    key: "customer-management",
    name: "Customer Management",
    icon: orderLogo,
  },
  {
    path: "manage-prices",
    element: <AdminManagePrices />,
    key: "manage-prices",
    name: "Manage Prices",
    icon: earningLogo,
  },
  {
    path: "manage-admin",
    element: <AdminAllAdminsManagement />,
    key: "manage-admin",
    name: "Manage Admin",
    icon: adminLogo,
  },
  {
    path: "manage-location",
    element: <AdminManageLocation />,
    key: "manage-location",
    name: "Manage Location",
    icon: locationLogo,
  },
  {
    key: "customer-management",
    path: "customer-management/:id",
    element: <AdminAllCustomerManagementDetails />,
  },

  {
    path: "notifications",
    element: <Notifications />,
    key: "notifications",
  },
];
