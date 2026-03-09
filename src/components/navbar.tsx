import { Logo } from "./ui/logo";

export const Navbar = () => {
  return (
    <div className="fixed top-0 z-150 flex h-13 w-full items-center justify-between backdrop-blur-lg md:w-[45rem] lg:w-[54rem] xl:w-[64rem]">
      <div className="absolute top-0 h-[30px] w-full bg-linear-to-t from-transparent to-green-200 opacity-20"></div>

      <div className="absolute bottom-0 h-[3px] w-full bg-linear-to-b from-transparent to-green-200 opacity-20"></div>
      <div className="font-brand ml-0 flex items-center tracking-tight text-white">
        <Logo className="-translate-y-0.5 scale-40 md:scale-46"></Logo>{" "}
        <div className="-translate-x-3 text-[24px] md:text-[26px]">Oslo AI</div>
      </div>
      <div className="flex gap-4 pr-5 text-[13px] text-white md:text-[15px]">
        <div className="cursor-pointer hover:text-neutral-400">Docs</div>
        <div className="cursor-pointer hover:text-neutral-400">Pricing</div>
        <div className="hidden cursor-pointer hover:text-neutral-400 md:block">
          About Us
        </div>
        <div className="hidden cursor-pointer hover:text-neutral-400 md:block">
          Company
        </div>
      </div>
    </div>
  );
};
