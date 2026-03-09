"use client";
import { motion } from "motion/react";
import { Logo } from "./ui/logo";
export const Footer = () => {
  return (
    <div className="font-inter flex h-full w-full flex-col items-center">
      <div className="relative my-10 flex h-[55vh] w-77 flex-col items-center overflow-hidden bg-neutral-900 md:my-20 md:w-[40rem] lg:w-[50rem] xl:w-4xl">
        <div className="absolute z-0 h-full w-full blur-xl">
          <div
            style={{
              clipPath:
                "polygon(44% 56%, 61% 43%, 75% 56%, 89% 46%, 100% 55%, 100% 100%, 0 100%, 0 39%, 13% 55%, 26% 49%)",
            }}
            className="absolute inset-0 z-0 h-full w-full bg-linear-to-b from-emerald-300 to-yellow-50"
          ></div>
        </div>
        <h3 className="relative z-40 mt-[18vh] text-2xl tracking-tight text-white md:text-4xl lg:text-5xl xl:text-6xl">
          Oslo AI got your back!
        </h3>
        <p className="z-30 mt-2 hidden text-stone-700 md:block md:text-[13px] lg:mt-4 lg:text-[15px] xl:text-[23.5x]">
          Start making your workflows effortless and focus on your business
          growth
        </p>
        <motion.button
          initial={{
            scale: 1,
          }}
          whileTap={{
            scale: [1, 0.96, 1],
          }}
          className="z-30 mt-4 cursor-pointer rounded-sm bg-neutral-900 px-4 py-1.5 text-[11px] text-white drop-shadow-sm drop-shadow-black hover:bg-neutral-800 lg:mt-8 lg:text-sm"
        >
          Start free trail
        </motion.button>
        <img
          src="bg-trees.png"
          height={10}
          width={900}
          className="pointer-events-none absolute bottom-0 z-0 opacity-20 grayscale-100 md:-bottom-20"
          alt=""
        />
      </div>
      <Footer_Details></Footer_Details>
      <div className="flex h-8 w-full justify-between p-2 text-[13px] text-white/50 md:w-[38rem] md:p-0 lg:w-[48rem] xl:w-[55rem]">
        <div>© 2026 Oslo AI, LLC.</div>
        <div>Terms and Privacy</div>
      </div>
    </div>
  );
};

const Footer_Details = () => {
  return (
    <div className="mt-0 grid h-40 w-full grid-cols-8">
      <div className="col-span-4 flex flex-col md:ml-12">
        <div className="font-brand bg flex text-4xl font-medium text-white">
          <div className="flex items-center">
            <Logo className="-translate-y-0 scale-55"></Logo>
            <div className="-translate-x-2">Oslo AI</div>
          </div>{" "}
        </div>
        <div></div>
      </div>
      <div className="flex flex-col gap-1 text-[12px] text-neutral-200 md:text-[14px]">
        <div className="mb-1 text-[14px] text-stone-500 md:mb-2 md:text-[16px]">
          Resources
        </div>
        <div className="cursor-pointer hover:text-neutral-400">Guides</div>
        {/* Blog Sessions annual conference Privacy and terms */}
        <div className="cursor-pointer hover:text-neutral-400">
          Customer stories
        </div>
        <div className="cursor-pointer hover:text-neutral-400">Blog</div>
      </div>
      <div className="flex flex-col gap-1 pl-10 text-[12px] text-neutral-200 md:pl-8 md:text-[14px]">
        <div className="mb-1 text-[14px] text-stone-500 md:mb-2 md:text-[16px]">
          Company
        </div>
        <div className="cursor-pointer hover:text-neutral-400">Jobs</div>

        <div className="cursor-pointer hover:text-neutral-400">
          Contact sales
        </div>
      </div>
      <div className="hidden flex-col gap-1 pl-8 text-[14px] text-neutral-200 md:flex">
        <div className="mb-2 text-[16px] text-stone-500">Support</div>
        <div className="cursor-pointer hover:text-neutral-400">Get Support</div>

        <div className="cursor-pointer hover:text-neutral-400">
          AI companies
        </div>
      </div>
    </div>
  );
};
