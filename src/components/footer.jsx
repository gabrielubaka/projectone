import facebook from "../assets/images/icon-facebook.svg";
import twitter from "../assets/images/icon-twitter.svg";
import instagram from "../assets/images/icon-instagram.svg";
import pinterest from "../assets/images/icon-pinterest.svg";

const Footer = () => {
  const footerData = [
    {
      headText: "Features",
      aTags: ["Link Shortening", "Branded Links", "Analytics"],
    },
    {
      headText: "Resources",
      aTags: ["Blog", "Developers", "Support"],
    },
    {
      headText: "Company",
      aTags: ["About", "Our Team", "Careers", "Contact"],
    },
  ];

  return (
    <div className="bg-[#232127] py-20">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-white flex flex-col lg:flex-row items-center lg:items-start justify-between">
          <p className="text-3xl mb-5 font-bold">Shortly</p>
          {footerData.map((item, i) => (
            <div key={i} className="text-center mb-3 lg:text-left">
              <p className="font-bold mb-2">{item.headText}</p>
              {item.aTags.map((item) => (
                <a
                  href="#"
                  className="block mb-1 text-[#9e9aa7] hover:text-[#2acfcf]"
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
          <div className="flex gap-3">
            <img src={facebook} />
            <img src={twitter} />
            <img src={instagram} />
            <img src={pinterest} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
