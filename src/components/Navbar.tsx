// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     //   <header className=" border-b">
//     // <div className="page-container h-20 flex justify-between items-center w-[80%]">
//     //       <Link
//     //         to="/"
//     //         className="text-3xl font-bold text-purple-600"
//     //       >
//     //         TaskDuty
//     //       </Link>

//     //       <nav className="flex items-center gap-8">
//     //         <Link
//     //           to="/tasks/new"
//     //           className="font-medium hover:text-purple-600 transition"
//     //         >
//     //           New Task
//     //         </Link>

//     //         <Link
//     //           to="/tasks"
//     //           className="font-medium hover:text-purple-600 transition"
//     //         >
//     //           All Tasks
//     //         </Link>

//     //         <img
//     //           src="https://i.pravatar.cc/150"
//     //           alt="avatar"
//     //           className="w-12 h-12 rounded-full border-2 border-purple-200"
//     //         />
//     //       </nav>
//     //     </div>
//     //   </header>

//     <header className="w-full min-h-20 py-3 border-b border-[#B8B6B6]">
//   <div className="w-[90%] lg:w-[80%] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
    
//     {/* Logo */}
//     <div className="flex items-center gap-2">
//       <img
//         src="/logo.svg"
//         alt="TaskDuty logo"
//         className="w-8 h-8 md:w-auto md:h-auto"
//       />

//       <Link
//         to="/"
//         className="text-xl md:text-[23px] font-semibold"
//       >
//         TaskDuty
//       </Link>
//     </div>

//     {/* Navigation */}
//     <nav className="flex items-center gap-4 md:gap-6 flex-wrap justify-center">
//       <Link
//         to="/tasks/new"
//         className="text-base md:text-[22px] font-medium hover:text-purple-600 transition"
//       >
//         New Task
//       </Link>

//       <Link
//         to="/tasks"
//         className="text-base md:text-[22px] font-medium hover:text-purple-600 transition"
//       >
//         All Tasks
//       </Link>

//       <div className="relative">
//         <img
//           src="/profile.svg"
//           alt="User avatar"
//           className="w-8 h-8 md:w-auto md:h-auto"
//         />

//         <div className="absolute bg-purple-600 h-3 w-3 rounded-full top-0 right-0"></div>
//       </div>
//     </nav>

//   </div>
// </header>
//   );
// }



import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full border-b border-[#B8B6B6]">
      <div className="w-[90%] lg:w-[80%] mx-auto h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="TaskDuty logo" />
          <Link to="/" className="text-xl md:text-2xl font-semibold">
            TaskDuty
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/tasks/new"
            className="text-lg font-medium hover:text-purple-600 transition"
          >
            New Task
          </Link>

          <Link
            to="/tasks"
            className="text-lg font-medium hover:text-purple-600 transition"
          >
            All Tasks
          </Link>

          <div className="relative">
            <img src="/profile.svg" alt="User avatar" />

            <div className="absolute bg-purple-600 h-3 w-3 rounded-full top-1 right-1"></div>
          </div>
        </nav>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1"
        >
          <span
            className={`w-6 h-0.5 bg-black transition-all ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>

          <span
            className={`w-6 h-0.5 bg-black transition-all ${
              isOpen ? "opacity-0" : ""
            }`}
          ></span>

          <span
            className={`w-6 h-0.5 bg-black transition-all ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-64 border-t border-[#B8B6B6]" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col items-center py-4 gap-4 bg-white">
          <Link
            to="/tasks/new"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium hover:text-purple-600"
          >
            New Task
          </Link>

          <Link
            to="/tasks"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium hover:text-purple-600"
          >
            All Tasks
          </Link>

          <div className="relative">
            <img src="/profile.svg" alt="User avatar" />

            <div className="absolute bg-purple-600 h-3 w-3 rounded-full top-0 right-0"></div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;