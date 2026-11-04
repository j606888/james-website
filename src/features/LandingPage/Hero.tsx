import Link from "next/link";
import Marquee from "@/components/Marquee";

const Hero = () => {
  return (
    <>
      <div className="flex flex-col items-center justify-center gap-4 px-5 pt-15 pb-10 text-center bg-[linear-gradient(76deg,#F2F2F2_20.9%,#777_65.37%)] bg-clip-text text-transparent md:pt-30 md:pb-25 lg:pb-40">
        <h2 className="text-2xl font-medium md:text-[32px]">嗨，我是 James Lee</h2>
        <h1 className="text-[32px] font-medium md:text-[48px]">
          全端工程師
          <br className="block md:hidden"/> x<br className="block md:hidden"/> UI/UX Designer
        </h1>
        <p className="text-[20px] font-medium md:text-[32px]">
          擁有6年開發經驗，
          <br className="block md:hidden"/>
          專精後端系統與前端設計，
          <br />
          能同時兼顧程式架構與使用者體驗
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 w-full mt-2">
          <Link
            href="/#contact"
            className="flex items-center justify-center flex-auto h-[40px] px-3 whitespace-nowrap bg-[#FFFFFF]/90 rounded-sm text-black cursor-pointer md:w-auto md:px-6 md:flex-none md:font-medium"
          >
            免費聊聊你的需求
          </Link>
          <Link
            href="/#portfolio"
            className="flex items-center justify-center flex-auto h-[40px] px-3 whitespace-nowrap border border-[#F2F2F2] text-white rounded-sm cursor-pointer md:w-auto md:px-6 md:flex-none md:font-medium"
          >
            看看我做過什麼
          </Link>
        </div>
      </div>
      <Marquee />
    </>
  );
};

export default Hero;
