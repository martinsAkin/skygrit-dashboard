import { NavLink } from "react-router-dom";
// useLocation
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import homeIcon from "/assets/house-simple.svg";
import requestIcon from "/assets/arrows-left-right.svg";
import policyIcon from "/assets/material-symbols_text-compare-outline.svg";
import alertIcon from "/assets/si_notifications-line.svg";
import reportIcon from "/assets/presentation-chart.svg";
import userIcon from "/assets/user-gear.svg";
import auditIcon from "/assets/watch.svg";
import helpIcon from "/assets/link.svg";
import userManualIcon from "/assets/ix_user-manual.svg";
import settingsIcon from "/assets/settings.svg";
import logOutIcon from "/assets/Icons/sign-out.svg";
import skyGrit from "/assets/SkygritLogoWhite.svg";
import user from "/assets/Icons/client.svg"


interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}
const Sidebar = ({ isCollapsed, toggleSidebar }: SidebarProps) => {
 interface sidebarType {
  icon: string;
  title: string;
  to: string;
 }

 const sideBar: sidebarType[] = [
  { icon: homeIcon, title: "Dashboard", to: "/dashboard" },
  { icon: requestIcon, title: "Request", to: "/requests/dashboard" },
  { icon: user, title: "Client Management", to: "/client-management"},
  { icon: policyIcon, title: "Policy Management", to: "/policy-management" },
  { icon: alertIcon, title: "Alert & Notifications", to: "/notifications" },
  { icon: reportIcon, title: "Reports & Analytics", to: "/reports" },
  { icon: userIcon, title: "User Management", to: "/user-management" },
  { icon: auditIcon, title: "Audit Trail", to: "/audit" },
  { icon: helpIcon, title: "Help & Support", to: "/support" },
  { icon: userManualIcon, title: "User Manual", to: "/manual" },
  { icon: settingsIcon, title: "Settings", to: "/settings" },
 ];

//  const [toggle, setToggle] = useState(false);
//  const location = useLocation();
 const navigate = useNavigate();

 // Function to check if a route is active
//  const isActive = (path: string) => {
//   return location.pathname === path || location.pathname.startsWith(path + "/");
//  };

 
return (
  <aside
    className={`fixed top-0 left-0 z-50
      ${isCollapsed ? "w-20" : "w-64"}
      h-dvh bg-[#030E20]
      flex flex-col overflow-hidden
      transition-all duration-300`}
  >
    {/* Sidebar Header */}
    <section className="flex justify-between items-center px-4 py-[10px] shrink-0">

      {!isCollapsed && (
        <img
          className="w-[114px] h-[50px] object-contain"
          src="/assets/RwandAir-Logo.webp"
          alt="logo"
        />
      )}

      <button onClick={toggleSidebar}>
        <img
          src="/assets/Icons/sidebar-left.svg"
          alt="Toggle sidebar"
        />
      </button>
    </section>

    {/* Menu Items */}
    <section className="px-[16px] py-3 flex-1 min-h-0 overflow-y-auto">

      {sideBar.map((item) => (
        <NavLink
  to={item.to}
  className={({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
    ${
      isActive
        ? "bg-[#14243B] text-white"
        : "text-gray-400 hover:text-white hover:bg-[#14243B]"
    }`
  }
>
  <img
    src={item.icon}
    alt=""
    className="w-5 h-5"
  />

  {!isCollapsed && (
    <span className="text-sm font-medium">
      {item.title}
    </span>
  )}
</NavLink>
      ))}

    </section>

    {/* Bottom Section */}
    <section className="mt-auto px-[16px] pb-4 pt-3 shrink-0">

      {/* Account Information */}
      <div className="p-2 flex flex-row gap-3 items-center">

        <div className="flex justify-center items-center shrink-0
          w-[34px] h-[34px] rounded-full bg-[#0D47A1]
          text-white text-2xl font-bold"
        >
          RA
        </div>

        {!isCollapsed && (
          <span>
            <h2 className="text-[12px] font-medium text-white">
              RwandAir
            </h2>
            <p className="text-[11px] text-[#93C5FD]">
              Admin Account
            </p>
          </span>
        )}

      </div>

      {/* Logout */}
      <NavLink
        to="/"
        className="p-2 flex flex-row gap-3 items-center mt-3 cursor-pointer"
        onClick={() => {
          Cookies.remove("token");
          Cookies.remove("tokenType");
          navigate("/");
        }}
      >
        <img
          className="w-[24px] h-[24px] shrink-0"
          src={logOutIcon}
          alt="Logout"
        />

        {!isCollapsed && (
          <p className="text-[16px] text-[#888991]">
            Logout
          </p>
        )}
      </NavLink>

      {/* Powered By */}
      {!isCollapsed && (
        <div className="p-2 flex flex-row items-center gap-1 mt-3">
          <p className="text-[12px] font-bold text-[#888991]">
            Powered By
          </p>

          <img
            className="w-[85px]"
            src={skyGrit}
            alt="SkyGrit"
          />
        </div>
      )}

    </section>
  </aside>
);
};

export default Sidebar;
