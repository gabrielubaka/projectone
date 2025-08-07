import images from "../assets/images/illustration-working.svg";

const MainSection = () => {
  return (
    <>
      <div className="lg:flex flex-row-reverse justify-between items-center max-w-[1440px] mx-auto">
        <div className="p-3">
          <img src={images} />
        </div>
        <div className="p-3 lg:w-[500px] text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl p-3 font-bold text-[#3b3054]">
            More than just shorter links
          </h1>
          <p className="p-3 text-[#9e9aa7]">
            Build your brand’s recognition and get detailed insights on how your
            links are performing.
          </p>
          <div className="p-3">
            <button className="bg-[#2acfcf] text-white px-5 py-4 rounded-full w-[200px]  hover:bg-[#73dddd]">
              <a href="#">Get Started</a>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainSection;
