import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 flex items-center px-5 border-b border-[#F2F2F2/50] bg-[#000000]/60 h-[72px] backdrop-blur-[3px]">
      <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4">
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="James Lee"
            width={126}
            height={17}
            priority
            className="h-[16px] w-auto md:h-[20px]"
          />
        </Link>
        <Link
          href="/#contact"
          className="flex items-center justify-center h-[36px] px-3 bg-[#FFFFFF]/90 rounded-sm text-black text-sm font-medium whitespace-nowrap md:text-base"
        >
          免費聊聊你的需求
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
