import Image from "next/image";

const CONTENT = [
  {
    title: "馬太網路 後台網站",
    description:
      "串接 Google Maps API 擷取指定區域的公司資訊，並透過第三方服務檢測 Email 健康狀況。同時導入 OpenAI API，實現多項智慧化功能，提升系統應用價值。",
    image: "/projects/eagletrade/cover.jpg",
  },
  {
    title: "晉宏實業 形象網站",
    description:
      "與設計師協作，從零打造傳統產業的企業形象網站。透過與業務部門的密切溝通，最終完成兼具專業企業形象與年輕活力元素的網站設計與開發。",
    image: "/projects/jinnhorng/cover.jpg",
  },
];

const Portfolio = () => {
  return (
    <div className="relative px-5 scroll-mt-[80px]" id="portfolio">
      <div className="max-w-[1280px] w-full mx-auto">
        <div className="flex flex-col gap-6 md:gap-10">
          <div className="flex flex-col gap-2 items-center">
            <h3 className="text-xl font-semibold text-[#F2F2F2] md:text-[28px]">
              作品集
            </h3>
            <p className="text-sm text-[#C2C2C2] md:text-base lg:text-lg">
              接案 & Side Project
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {CONTENT.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 p-4 bg-[linear-gradient(180deg,#3A3A3A_9.79%,#181818_89.02%)] rounded-[10px] md:flex-row-reverse md:p-6 md:bg-[linear-gradient(99deg,#232323_9.67%,#161616_84.56%)]"
              >
                <div className=" rounded-[10px] md:w-[45%] overflow-hidden group">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={909}
                    height={600}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="w-full h-full object-cover group-hover:scale-103 transition-all duration-1000"
                  />
                </div>
                <div className="flex flex-col gap-4 md:py-3 md:pr-4 md:flex-1">
                  <h4 className="text-xl font-semibold text-[#F2F2F2] md:text-[24px]">
                    {item.title}
                  </h4>
                  <p className="text-[#D3D3D3] leading-[160%] md:text-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
