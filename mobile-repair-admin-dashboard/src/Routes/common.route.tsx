import ChangePassword from "../Components/Dashboard/Profile/ChangePassword";
import EditProfile from "../Components/Dashboard/Profile/EditProfile";
import CustomerResponsibilityPage from "../pages/Common/settings/CustomerResponsibilitiesPage";
import ImportantNoticePage from "../pages/Common/settings/ImportantNoticePage";
import PricingPage from "../pages/Common/settings/PricingPage";
import RepairLiabilityPage from "../pages/Common/settings/RepairLiabilityPage";
import WarrantyCoveragePage from "../pages/Common/settings/WarrantyCoveragePage";

//* ------------------ICONS------------------
import profileLogo from "/images/dashboard-logo/profile.svg";
import settingLogo from "/images/dashboard-logo/setting.svg";

export const commonPaths = [
  {
    path: "profile",
    element: <EditProfile />,
    key: "profile",
    name: "Profile",
    icon: profileLogo,
  },
  {
    key: "setting",
    name: "Setting",
    icon: settingLogo,
    children: [
      {
        key: "change-password",
        path: "setting/change-password",
        name: "Change Password",
        icon: <span>&#8226;</span>,
        element: <ChangePassword />,
      },
      {
        key: "reprir-liability",
        path: "setting/reprir-liability",
        name: "Reprir Liability",
        icon: <span>&#8226;</span>,
        element: <RepairLiabilityPage />,
      },
      {
        key: "warranty-coverage",
        path: "setting/warranty-coverage",
        name: "Warranty Coverage",
        icon: <span>&#8226;</span>,
        element: <WarrantyCoveragePage />,
      },
      {
        key: "customer-responsibility",
        path: "setting/customer-responsibility",
        name: "Customer Responsibilities",
        icon: <span>&#8226;</span>,
        element: <CustomerResponsibilityPage />,
      },
      {
        key: "pricing",
        path: "setting/pricing",
        name: "Pricing",
        icon: <span>&#8226;</span>,
        element: <PricingPage />,
      },
      {
        key: "important-notice",
        path: "setting/important-notice",
        name: "Important Notice",
        icon: <span>&#8226;</span>,
        element: <ImportantNoticePage />,
      },
    ],
  },
];
