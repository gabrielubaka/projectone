import logo from "../assets/images/logo.svg";

const TopHeader = () => {
  return (
    <>
      <div className="flex justify-between items-center mx-auto px-4 py-6  lg:hidden mb-10">
        <img src={logo} className=" cursor-pointer" />

        <i className="ri-menu-line text-3xl text-[hsl(257, 7%, 63%)]"></i>
      </div>
      <div className="max-w-[1440px]  mx-auto px-4 py-6 lg:block hidden ">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-5 ">
            <img src={logo} className=" cursor-pointer" />
            <div className="flex space-x-3 text-[#bfbfbf]">
              <a
                href="#"
                className="hover:text-[hsl(257, 27%, 26%)] hover:font-bold"
              >
                Features
              </a>
              <a
                href="#"
                className="hover:text-[hsl(257, 27%, 26%)] hover:font-bold"
              >
                Pricing
              </a>
              <a
                href="#"
                className="hover:text-[hsl(257, 27%, 26%)] hover:font-bold"
              >
                Resources
              </a>
            </div>
          </div>
          <div className="flex space-x-4 text-[#bfbfbf]">
            <button className="hover:text-[hsl(257, 27%, 26%)] hover:font-bold">
              <a href="#">Login</a>
            </button>
            <button className="bg-[#2acfcf] text-white px-5 py-2 rounded-full hover:bg-[#73dddd] transition">
              <a href="#"> Sign Up</a>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TopHeader;
