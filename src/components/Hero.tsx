"use client";
import { cn } from "@/lib/utils";
import { Sakura_leafs } from "./ui/sakura-leafs";
import { SceneryFrame } from "./ui/sceneryframe";
import { motion } from "motion/react";
export const Hero = () => {
  return (
    <div className="relative z-0 h-screen w-full overflow-hidden">
      <Sakura_leafs></Sakura_leafs>
      <SceneryFrame></SceneryFrame>
      <div className="absolute bottom-45 h-[24vh] w-full bg-linear-to-t from-transparent to-emerald-200 opacity-10"></div>
      <div className="mt-[5vh] ml-5 md:ml-10">
        <h1
          className={cn(
            "font-brand w-80 text-[58px] font-medium tracking-tight text-white md:w-md xl:w-xl",
            "text-[29px] md:text-[43px] lg:text-[45px] xl:text-[55px]",
            "leading-8 md:leading-11 lg:leading-12 xl:leading-13",
          )}
        >
          The Only AI tool you will ever need for Intigrations.
        </h1>
        <p
          className={cn(
            "font-inter mt-2 w-60 text-white/70 md:w-75 lg:w-90 xl:w-sm",
            "text-[12px] md:text-[12px] lg:text-[13px] xl:text-[14px]",
          )}
        >
          Intigrate your hard workflows with ease with Our AI decluttring hard
          steps for you.
        </p>

        <div className="relative z-100 mt-[5vh] mb-[8vh] flex gap-8">
          <button className="group relative z-0 cursor-pointer px-3 py-1.5 tracking-wider text-white">
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-yellow-200 to-emerald-200 opacity-0 blur-[5px] transition-opacity duration-200 group-hover:opacity-100"></div>
            <div className="bg-background absolute -inset-0.5 -z-9 blur-[1px]"></div>
            <div className="absolute top-0 left-0 h-[1px] w-full bg-[repeating-linear-gradient(_to_right,rgba(255,255,255,0.3)_0px,rgba(255,255,255,0.7)_6px,transparent_6px,transparent_12px)] [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_70%,transparent_100%)]" />
            <div className="absolute bottom-0 left-0 h-[1px] w-full bg-[repeating-linear-gradient(_to_left,rgba(255,255,255,0.3)_0px,rgba(255,255,255,0.7)_6px,transparent_6px,transparent_12px)] [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_70%,transparent_100%)]" />
            <div className="absolute top-0 left-0 h-full w-px bg-[repeating-linear-gradient(_to_top,rgba(255,255,255,0.3)_0px,rgba(255,255,255,0.7)_6px,transparent_6px,transparent_12px)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_70%,transparent_100%)]" />
            <div className="absolute top-0 right-0 h-full w-px bg-[repeating-linear-gradient(_to_bottom,rgba(255,255,255,0.3)_0px,rgba(255,255,255,0.7)_6px,transparent_6px,transparent_12px)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_70%,transparent_100%)]" />
            <div className="text-[13px] text-white lg:text-[15px]">
              Free access
            </div>
          </button>
          <button className="group relative z-0 cursor-pointer px-3 py-1.5 tracking-wider text-white">
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-yellow-200 to-emerald-200 opacity-0 blur-[5px] transition-opacity duration-200 group-hover:opacity-100"></div>
            <div className="bg-background absolute -inset-0.5 -z-9 blur-[1px]"></div>
            <div className="absolute top-0 left-0 h-[1px] w-full bg-[repeating-linear-gradient(_to_right,rgba(255,255,255,0.3)_0px,rgba(255,255,255,0.7)_6px,transparent_6px,transparent_12px)] [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_70%,transparent_100%)]" />
            <div className="absolute bottom-0 left-0 h-[1px] w-full bg-[repeating-linear-gradient(_to_left,rgba(255,255,255,0.3)_0px,rgba(255,255,255,0.7)_6px,transparent_6px,transparent_12px)] [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_70%,transparent_100%)]" />
            <div className="absolute top-0 left-0 h-full w-px bg-[repeating-linear-gradient(_to_top,rgba(255,255,255,0.3)_0px,rgba(255,255,255,0.7)_6px,transparent_6px,transparent_12px)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_70%,transparent_100%)]" />
            <div className="absolute top-0 right-0 h-full w-px bg-[repeating-linear-gradient(_to_bottom,rgba(255,255,255,0.3)_0px,rgba(255,255,255,0.7)_6px,transparent_6px,transparent_12px)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_70%,transparent_100%)]" />
            <div className="text-[13px] text-white lg:text-[15px]">Sign Up</div>
          </button>
        </div>
      </div>
    </div>
  );
};
