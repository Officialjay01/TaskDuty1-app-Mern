import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <>
  
     {/* <section className="max-w-6xl mx-auto px-4 py-24">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
         <h1 className="text-6xl font-bold leading-tight">
             Manage your Tasks on
           <span className="block text-purple-600">
             TaskDuty
            </span>
          </h1>

         <p className="text-gray-600 text-xl mt-6 leading-relaxed">
           Organize work,
            personal projects,
            and urgent tasks
            efficiently using a
            simple and modern
           task management
           application.
          </p>

          <Link
            to="/tasks"
            className="inline-block mt-8 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg text-lg"
          >
            Go to My Tasks
          </Link>
        </div>

        <div>
          <img
            src="./taskmanager.svg"
            alt="TaskDuty Hero"
            className="w-full"
          />
        </div>
      </div>
    </section> */}

 <div className="w-full min-h-screen mt-[81px]">
  <div className="w-[90%] lg:w-[80%] mx-auto flex flex-col lg:flex-row justify-between items-center gap-10">
    
    {/* Right Card */}
    <div className="w-full lg:w-[50%] text-center lg:text-left">
      <h1 className="text-[32px] md:text-[40px] font-medium">
        Manage your Tasks on{" "}
        <span className="text-[#974FD0]">TaskDuty</span>
      </h1>

      <div>
        <h1 className="text-[#737171] text-[24px] md:text-[20px] mt-5 font-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing <span className="block">elit. Non
          tellus, sapien, morbi ante nunc euismod ac </span>felis ac. Massa et,
          at platea tempus duis non eget. Hendrerit tortor fermentum
          bibendum mi nisl <span className="block"> semper porttitor. Nec accumsan. </span>
        </h1>
      </div>

      <Link to="/tasks">
        <button className="bg-[#974FD0] text-white w-full sm:w-[200px] h-[50px] rounded-md hover:bg-[#7a3db3] mt-6 cursor-pointer">
          <span className="text-[20px] md:text-[24px]">
            Go To My Tasks
          </span>
        </button>
      </Link>
    </div>

    {/* Left Card */}
    <div className="w-full lg:w-[45%]">
      <img
        src="./taskmanager.svg"
        alt="Task Manager"
        className="w-full h-auto"
      />
    </div>

  </div>
</div>
    </>
  );
}