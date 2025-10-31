import { FaSearch, FaBell, FaEnvelope } from "react-icons/fa";
import logo from "../src/assets/logoo.png"

export default function Header() {
  return (
    <header className="bg-white text-white flex items-center justify-between py-3 px-10 shadow-md w-full fixed top-0 left-0 right-0">
      <div className="max-w-7xl flex items-center gap-4">
        <img src={logo} alt="Company Logo" className="h-10 w-auto" />

        <div className="relative border-2 border-gray-300 rounded-lg w-[500px]">
          <input type="text" placeholder="Search... " className="pl-10 pr-4 py-1 rounded-md text-black focus:outline-none bg-gray-200 w-full"/>
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>
      </div>

      <nav className="flex gap-2">
        <button className="flex items-center justify-center w-7 h-7 bg-gray-100 border border-black rounded-md hover:bg-gradient-to-l from-[#0164B8] to-[#01345E]">
          <i className="fa-solid fa-question text-gray-700 text-[10px] px-1 w-4 h-4 bg-gray-100 border-2 border-gray-700 rounded-full justify-center flex items-center"></i>
        </button>
        <button className="flex items-center justify-center w-7 h-7 bg-gray-100 border border-black rounded-md hover:bg-gradient-to-l from-[#0164B8] to-[#01345E]">
          <i className="fa-regular fa-bell text-lg text-gray-700 text-[10px] px-1 w-4 h-4 bg-gray-100 justify-center flex items-center"></i>
        </button>
        <button className="flex items-center justify-center w-7 h-7 bg-gray-100 border border-black rounded-md hover:bg-gradient-to-l from-[#0164B8] to-[#01345E]">
          <i className="fa-solid fa-gear text-gray-700 text-[10px] px-1 w-4 h-4 bg-gray-100 border-2 border-gray-700 rounded-full justify-center flex items-center"></i>
        </button>
        <button className="flex items-center justify-center w-7 h-7 bg-gray-100 border border-black rounded-md hover:bg-gradient-to-l from-[#0164B8] to-[#01345E]">
          <i className="fa-regular fa-user text-gray-700 text-[10px] px-1 w-4 h-4 bg-gray-100 border-2 border-gray-700 rounded-full justify-center flex items-center"></i>
        </button>
        <button className="flex items-center justify-center w-7 h-7 bg-gray-100 border border-black rounded-md hover:bg-gradient-to-l from-[#0164B8] to-[#01345E]">
          <i className="fa-solid fa-moon text-gray-700 text-[10px] px-1 w-4 h-4 bg-gray-100 border-2 border-black rounded-full justify-center flex items-center"></i>
        </button>
        <span className="ml-2 font-medium text-gray-700">John Moralde</span>
      </nav>
      
    </header>
  );
}
