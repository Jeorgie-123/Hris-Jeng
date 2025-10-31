export default function Navbar(){
  return(
   <nav className="flex gap-12 items-center bg-gradient-to-l from-[#0164B8] to-[#01345E] h-12 py-3 px-10 justify-between 2xl:justify-center">

    <button className="flex items-center gap-2 font-bold"><i className="fa-regular fa-house text-lg"></i></button>

    <button className="flex items-center gap-2 font-bold">
      <i className="fas fa-users"></i> Employee Directory<i className="fa-solid fa-arrow-down"></i>
    </button>

    <button className="flex items-center gap-2 font-bold">
      <i className="fas fa-clock"></i> Timekeeping (DTR)<i className="fa-solid fa-arrow-down"></i>
    </button>

    <button className="flex items-center gap-2 font-bold">
      <i className="fas fa-calendar-alt"></i> Leave Management<i className="fa-solid fa-arrow-down"></i>
    </button>

    <button className="flex items-center gap-2 font-bold">
      <i className="fas fa-money-bill-wave"></i> Payroll<i className="fa-solid fa-arrow-down"></i>
    </button>

    <button className="flex items-center gap-2 font-bold">
      <i className="fas fa-chart-line"></i> Reports & Compliance<i className="fa-solid fa-arrow-down"></i>
    </button>
  </nav>

  );
}