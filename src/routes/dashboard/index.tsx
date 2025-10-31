export default function DashboardHome() {
  return (
    <div className="py-6 px-20 space-y-4">
      {/* Overview */}
      <section>
        <p className="text-[#01345E] mb-3 font-semibold text-md tracking-wide">Overview</p>
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[250px] h-40 bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-between text-white p-4 rounded-xl">
            <div className="flex justify-between items-start"> 
              <p>Payroll Overdue</p>
              <p>$</p>
            </div>

            <div className="flex-col mt-3">
              <h1 className="text-xl font-bold">March 15, 2025</h1>
              <p className="text-sm font-thin">Next payroll run</p>
              <p className="text-xs rounded-full bg-red-600 py-0.5 inline-block px-2">Action Required</p>
            </div>
          </div>

          <div className="flex-1 min-w-[250px] h-40 bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-start text-white p-4 rounded-xl">
            <div className="flex justify-between items-start">
              <p>On Leave</p>
              <i className="fas fa-calendar-alt"></i>
            </div>

            <div className="mt-7">
              <h1 className="text-xl font-bold">12</h1>
              <p className="text-sm font-thin">Employees currently on leave</p>
            </div>
          </div>

          <div className="flex-1 min-w-[250px] h-40 bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-between text-white p-4 rounded-xl">
            <div className="flex justify-between items-start"> 
              <p>DTR Warnings</p>
              <p><i className="fas fa-clock"></i></p>
            </div>

            <div className="flex-col mt-3">
              <h1 className="text-xl font-bold">9</h1>
              <p className="text-sm font-thin">Late/absent entries</p>
              <p className="text-xs rounded-full bg-red-600 py-0.5 inline-block px-2">Action Required</p>
            </div>
          </div>

          <div className="flex-1 min-w-[250px] h-40 bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-start text-white p-4 rounded-xl">
            <div className="flex justify-between items-start">
              <p>Total Employees</p>
              <i className="fas fa-users"></i>
            </div>

            <div className="mt-7">
              <h1 className="text-xl font-bold">28</h1>
              <p className="text-sm font-thin">Active employees</p>
            </div>
          </div>
        </div>
      </section>

      {/* Alerts and Reminders */}
      <section className="space-y-3">
        <p className="text-[#01345E] mb-3 font-semibold text-md tracking-wide">Alerts & Reminders</p>
        <div className="bg-white px-3 py-3 rounded-md border border-gray-700 shadow-sm">
          <div className="flex items-start space-x-2 text-gray-700">
            <span><i className="fa-solid fa-triangle-exclamation"></i></span>
            <div>
              <p className="font-semibold">SSS Deadline Approaching</p>
              <p className="text-sm text-gray-800">SSS R3 form must be submitted by March 10, 2025</p>
            </div>
          </div>
        </div>

        <div className="bg-white px-3 py-3 rounded-md border border-gray-700 shadow-sm">
          <div className="flex items-start space-x-2 text-gray-700">
            <span><i className="fa-solid fa-triangle-exclamation text-red-500"></i></span>
            <div>
              <p className="font-semibold text-red-500">BIR 1601C Due</p>
              <p className="text-sm text-red-500">Monthly remittance due in 5 days</p>
            </div>
          </div>
        </div>

        <div className="bg-white px-3 py-3 rounded-md border border-gray-700 shadow-sm">
          <div className="flex items-start space-x-2 text-gray-700">
            <span><i className="fa-solid fa-triangle-exclamation"></i></span>
            <div>
              <p className="font-semibold text-gray-700">Late Log Entries</p>
              <p className="text-sm text-gray-700">15 employees have incomplete time logs for this week</p>
            </div>
          </div>
        </div>
      </section>

      {/* Payroll Alerts */}
      <section>
        <p className="text-[#01345E] mb-3 font-semibold text-md tracking-wide">Payroll Alerts</p>
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[250px] h-30 bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-between text-white p-4 rounded-xl">
            <div>
              <div className="flex items-start justify-between">
                <p className="font-semibold">Payroll Processing Alert</p>
                <p className="text-xs bg-red-600 px-2 py-0.4 rounded-full">High</p>
              </div>
              <p className="text-xs mt-1 text-gray-200 font-thin">February 2025 payroll ready for final review and processing</p>
            </div>
            <div className="mt-10">
              <p className="text-lg mt-1 text-gray-200 font-bold">₱1,245,500.00</p>
            </div>
          </div>

          <div className="flex-1 min-w-[250px] h-30 bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-between text-white p-4 rounded-xl">
            <div>
              <div className="flex items-start justify-between">
                <p className="font-semibold">Government Contributions</p>
                <p className="text-xs bg-orange-400 px-2 py-0.4 rounded-full">Medium</p>
              </div>
              <p className="text-xs mt-1 text-gray-200 font-thin">SSS, PhilHealth, and Pag-IBIG contributions calculated</p>
            </div>
            <div>
              <p className="text-lg mt-1 text-gray-200 font-bold">₱187,200.00</p>
            </div>
          </div>

          <div className="flex-1 min-w-[250px] h-30 bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-between text-white p-4 rounded-xl">
           <div>
              <div className="flex items-start justify-between">
                <p className="font-semibold">13th Month Pay</p>
                <p className="text-xs bg-green-600 px-2 py-0.4 rounded-full">Low</p>
              </div>
              <p className="text-xs mt-1 text-gray-200 font-thin">13th month pay calculation ready for 12 employees</p>
            </div>
            <div>
              <p className="text-lg mt-1 text-gray-200 font-bold">₱156,800.00</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leave Request Summary */}
      <section>
        <p className="text-[#01345E] mb-3 font-semibold text-md tracking-wide">Leave Request Summary</p>
        <div className="bg-white px-3 py-3 border border-gray-700 shadow-sm">
          <div className="flex flex-col items-start text-gray-700">
            <p className="text-lg font-bold">Recent Leave Requests</p>
            <p className="text-sm">Manage employee leave requests</p>
          </div>
        </div>

        <div className="bg-white px-3 py-3 border border-gray-700 shadow-sm">
          <div className="flex gap-20 items-center">
            <div className="flex flex-col items-start text-gray-700">
              <p className="text-md font-bold">John Michael Moralde</p>
              <p className="text-sm">Vacation Leave • 5 days</p>
            </div>

            <div className="flex space-x-11">
              <p className="text-gray-700 text-sm font-bold">August 4-9</p>
              <p className="rounded-full bg-gray-300 text-xs text-black px-2 py-1">Pending</p>
            </div>

            <div className="flex space-x-1 text-gray-700">
              <i className="fa-regular fa-circle-check"></i>
              <i className="fa-regular fa-circle-xmark"></i>
            </div>
          </div>
        </div>

        <div className="bg-white px-3 py-3 border border-gray-700 shadow-sm">
          <div className="flex gap-20 items-center">
            <div className="flex flex-col items-start text-gray-700">
              <p className="text-md font-bold">John Michael Moralde</p>
              <p className="text-sm">Sick Leave • 2 days</p>
            </div>

            <div className="flex space-x-8">
              <p className="text-gray-700 text-sm font-bold">August 16-18</p>
              <p className="rounded-full bg-green-500 text-xs text-white font-bold px-2 py-1">Approved</p>
            </div>
          </div>
        </div>

        <div className="bg-white px-3 py-3 border border-gray-700 shadow-sm">
          <div className="flex gap-20 items-center">
            <div className="flex flex-col items-start text-gray-700">
              <p className="text-md font-bold">John Michael Moralde</p>
              <p className="text-sm">Emergency Leave • 1 day</p>
            </div>

            <div className="flex space-x-12">
              <p className="text-gray-700 text-sm font-bold">August 2-3</p>
              <p className="rounded-full bg-gray-300 text-xs text-black px-2 py-1">Pending</p>
            </div>

            <div className="flex space-x-1 text-gray-700">
              <i className="fa-regular fa-circle-check"></i>
              <i className="fa-regular fa-circle-xmark"></i>
            </div>
          </div>
        </div>

        <div className="bg-white px-3 py-3 border border-gray-700 shadow-sm">
          <div className="flex gap-20 items-center">
            <div className="flex flex-col items-start text-gray-700">
              <p className="text-md font-bold">John Michael Moralde</p>
              <p className="text-sm">Maternity Leave • 60 days</p>
            </div>

            <div className="flex space-x-6">
              <p className="text-gray-700 text-sm font-bold">April 1 May-30</p>
              <p className="rounded-full bg-green-500 text-xs text-white font-bold px-2 py-1">Approved</p>
            </div>
          </div>
        </div>
      </section>

       {/* DTR Overview */}
      <section>
        <p className="text-[#01345E] mb-3 font-semibold text-md tracking-wide">DTR Overview</p>
        <div className="flex flex-wrap gap-2">
          <div className="flex-1 min-w-[250px] bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-between text-white p-4 rounded-xl">
            <div className="flex flex-col items-start"> 
              <p className="text-lg font-bold">Today's Attendance</p>
              <p className="text-sm font-thin">Real-time attendance overview</p>
            </div>

            <div className="flex-col mt-5 space-y-4">
              <div className="justify-between flex">
                <p className="text-sm font-thin">Present</p>
                <p className="text-sm font-thin">142/156</p>
              </div>
              <div className="justify-between flex">
                <p className="text-sm font-thin">Late</p>
                <p className="text-sm font-bold">8</p>
              </div>
              <div className="justify-between flex">
                <p className="text-sm font-thin">Absent</p>
                <p className="text-sm font-bold">5</p>
              </div>
              <div className="justify-between flex">
                <p className="text-sm font-thin">On-time Rate</p>
                <p className="text-sm font-bold">91%</p>
              </div>
            </div>

            <div className="w-full bg-gray-700 rounded-full h-1 mt-5">
              <div className="bg-purple-400 h-1 rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>

          <div className="flex-1 min-w-[250px] bg-gradient-to-b from-[#0164B8] to-[#01345E] flex flex-col justify-start text-white p-4 rounded-xl">
             <div className="flex flex-col items-start"> 
              <p className="text-lg font-bold">Late Entries Today</p>
              <p className="text-sm font-thin">Employees who arrived late</p>
            </div>

            <div className="flex justify-between items-start mt-5">
              <div>
                <p className="text-sm font-bold">John Doe</p>
                <p className="text-xs text-gray-200 font-thin mt-0.5">IT</p>
              </div>
              <p className="text-sm font-bold">9:15 AM</p>
            </div>
            
            <div className="flex justify-between items-start mt-5">
              <div>
                <p className="text-sm font-bold">Michael Boom</p>
                <p className="text-xs text-gray-200 font-thin mt-0.5">HR</p>
              </div>
              <p className="text-sm font-bold">9:15 AM</p>
            </div>

            <div className="flex justify-between items-start mt-5">
              <div>
                <p className="text-sm font-bold">Jupiter Schrodinger</p>
                <p className="text-xs text-gray-200 font-thin mt-0.5">Absent</p>
              </div>
              <p className="text-sm font-bold">9:15 AM</p>
            </div>
          </div>
        </div>
          <p className="justify-end flex text-gray-600 text-sm mr-40 mt-1">12 entries pending approval</p>
      </section>

       {/* Quick Actions */}
      <section>
        <p className="text-[#01345E] mb-3 font-semibold text-md tracking-wide">Quick Actions</p>
        <div className="flex flex-wrap gap-2 justify-start 2xl:justify-between">
          <button className="bg-gradient-to-b from-[#0164B8] to-[#01345E] rounded-md px-9 py-2 text-sm"><i className="fa-solid fa-file-invoice mr-4"></i>Run Payroll</button>
          <button className="bg-gradient-to-b from-[#0164B8] to-[#01345E] rounded-md px-9 py-2 text-sm"><i className="fa-solid fa-file-invoice mr-4"></i>Send Payslips</button>
          <button className="bg-gradient-to-b from-[#0164B8] to-[#01345E] rounded-md px-9 py-2 text-sm"><i className="fa-solid fa-calendar mr-4"></i>Approve Leave</button>
          <button className="bg-gradient-to-b from-[#0164B8] to-[#01345E] rounded-md px-9 py-2 text-sm"><i className="fa-solid fa-clock mr-4"></i>Add Attendance</button>
          <button className="bg-gradient-to-b from-[#0164B8] to-[#01345E] rounded-md px-9 py-2 text-sm"><i className="fa-solid fa-person mr-4"></i>Add Staff</button>
          <button className="bg-gradient-to-b from-[#0164B8] to-[#01345E] rounded-md px-9 py-2 text-sm"><i className="fa-solid fa-calendar-days mr-4"></i>Upload Documents</button>
        </div>
      </section>
    </div>
  );
}
