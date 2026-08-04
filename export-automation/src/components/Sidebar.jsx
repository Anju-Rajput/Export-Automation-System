import {
  FaHome,
  FaUsers,
  FaEnvelope,
  FaChartBar,
  FaCog
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="w-64 bg-slate-900 text-white min-h-screen p-5">

      <h1 className="text-2xl font-bold mb-8">
        Export Automation
      </h1>

      <ul className="space-y-5">

        <li className="flex items-center gap-3 cursor-pointer">
          <FaHome /> Dashboard
        </li>

        <li>
          <Link to="/buyers" className="flex items-center gap-3 cursor-pointer"><FaUsers />Buyers</Link>
        </li>

        <li className="flex items-center gap-3 cursor-pointer">
          <FaEnvelope /> Campaign
        </li>

        <li className="flex items-center gap-3 cursor-pointer">
          <FaChartBar /> Reports
        </li>
        <li className="flex items-center gap-3 cursor-pointer">
          <Link to="/search">
            Buyer Search
          </Link>
        </li>

        <li className="flex items-center gap-3 cursor-pointer">
          <Link to="/email-validation">
            Email Validation
          </Link>
        </li>
        <li className="flex items-center gap-3 cursor-pointer">
          <Link to="/ai-email">
            AI Email
          </Link>
        </li>

        <li className="flex items-center gap-3 cursor-pointer">
          <FaCog /> Settings
        </li>

      </ul>

    </div>

  )

}

export default Sidebar;