import { useEffect, useState } from "react";
import Img1 from "../assets/images/icon-brand-recognition.svg";
import Img2 from "../assets/images/icon-detailed-records.svg";
import Img3 from "../assets/images/icon-fully-customizable.svg";

const ShortenLinkPage = () => {
  const [links, setLinks] = useState("");
  const [error, setError] = useState("");
  const [myLinks, setMylinks] = useState([]);
  const [loopingOverLinks, setLooping] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const cardInfo = [
    {
      name: "Brand Recognition",
      desc: "Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.",
      img: Img1,
    },
    {
      name: "Detailed Records",
      desc: "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.",
      img: Img2,
    },
    {
      name: "  Fully Customizable",
      desc: "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
      img: Img3,
    },
  ];

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("MyLinks"));
    setLooping(data);
    console.log(data);
  }, [myLinks]);

  const shortenLink = async () => {
    if (!links) {
      setError("Please add a link");
      return;
    }
    try {
      const response = await fetch(
        ` https://tinyurl.com/api-create.php?url=${encodeURIComponent(links)}`,
        {
          method: "GET",
        }
      );

      if (!response.ok) {
        setError("Failed to shorten this Link");
        return;
      }
      const shortenedUrl = await response.text();

      const LinkSaved = JSON.parse(localStorage.getItem("MyLinks") || "[]");
      LinkSaved.push({ oldLink: links, newLink: shortenedUrl });
      setMylinks((prev) => [...prev, shortenedUrl]);

      localStorage.setItem("MyLinks", JSON.stringify(LinkSaved));
      setError("");
      setLinks("");
    } catch (error) {
      console.error("Fetch failed:", error.message);
      setError("Network error. Please try again.");
    }
  };

  const copyLink = (val, i) => {
    navigator.clipboard.writeText(val);
    setCopiedIndex(i);
  };

  return (
    <div className=" bg-[#ededed] text-[#3b3054] pb-10 ">
      <div className="max-w-[1440px] mx-auto">
        <div className="w-[90%] lg:w-[100%] h-auto mx-auto bg-no-repeat bg-cover bg-center px-4 py-8 bg-[url('/bg-shorten-mobile.svg')] lg:bg-[url('/bg-shorten-desktop.svg')] bg-[#3b3054] rounded-lg relative bottom-23 lg:bottom-14 md:bottom-16 mt-30 ">
          <div className="mx-auto flex flex-col sm:flex-row gap-4 w-full lg:px-10">
            <input
              type="text"
              placeholder="Shorten a link here..."
              className={`flex-1 px-4 py-4 rounded-md outline-none text-sm bg-white  border ${
                error
                  ? "border-[#f46262] border-3 placeholder:text-[#f46262]"
                  : "border-transparent"
              }`}
              value={links}
              onChange={(e) => setLinks(e.target.value)}
            />

            <button
              className="bg-[#2acfcf] text-white px-6 py-3 rounded-md hover:bg-[#73dddd] transition cursor-pointer"
              onClick={shortenLink}
            >
              Shorten it!
            </button>
          </div>
          <div className="lg:px-10">
            {error && <p className=" italic text-[#f46262] text-sm">{error}</p>}
          </div>
        </div>

        {loopingOverLinks?.map((val, i) => (
          <div
            key={i}
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-6 py-4 px-2 bg-white mb-4 rounded-lg w-[90%] lg:w-[100%] mx-auto relative top-[-46px]"
          >
            <p className="text-[#3b3054] text-[18px] font-semibold  truncate">
              {val.oldLink}
            </p>

            <hr className="w-full border-t-2 border-[#9e9aa7] my-2 lg:hidden" />

            <div className="flex flex-col gap-2 lg:flex-row lg:gap-4 lg:items-center">
              <p className="text-[#2acfcf] text-[18px] font-semibold">
                {val.newLink}
              </p>
              <button
                className={`bg-[#2acfcf] text-white px-6 py-3 rounded-md  transition cursor-pointer w-full ${
                  copiedIndex === i ? "bg-[#3b3054]" : ""
                }`}
                onClick={() => copyLink(val.newLink, i)}
              >
                {copiedIndex === i ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        ))}
        <div className="text-center px-3 py-6 lg:w-[40%] mx-auto ">
          <p className="text-[#3b3054] text-4xl font-semibold">
            Advanced Statistics
          </p>
          <p className="text-[#9e9aa7] leading-6.5 px-8">
            Track how your links are performing across the web with our advanced
            statistics dashboard.
          </p>
        </div>
        <div className="mx-auto mb-2 lg:flex mt-16 items-center">
          {cardInfo.map((items, i) => (
            <div
              className={`flex flex-col lg:flex-row items-center mb-8 text-center lg:text-left `}
              key={i}
            >
              <div className="bg-white w-[80%] lg:w-[100%] p-4 rounded-md">
                <div className="bg-[#3b3054] w-20 h-20 flex items-center py-2 rounded-full  mx-auto relative bottom-14 right-0 left-0 lg:left-[-40%]">
                  <img src={items.img} className="mx-auto" />
                </div>
                <div>
                  <p className="text-[#3b3054] text-2xl font-bold mb-2">
                    {items.name}
                  </p>
                  <p className="text-[#9e9aa7]">{items.desc}</p>
                </div>
              </div>
              <div
                className={`bg-[#2acfcf] h-16 w-2 lg:h-2 lg:w-13 
                }   ${i === 2 ? "hidden" : ""} `}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShortenLinkPage;
