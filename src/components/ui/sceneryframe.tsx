"use client";
import { motion } from "motion/react";

export const SceneryFrame = () => {
  return (
    <div className="relative mt-[20vh] h-[30vh] w-full overflow-hidden bg-linear-to-b from-[#FDFFE0] to-[#D6F4FD]">
      <img
        src={"./mount-fuji-grass.png"}
        height={0}
        alt="grass"
        width={0}
        className="absolute top-0 w-[35vh] opacity-50"
      ></img>
      <img
        src={"./japnese-mountains.png"}
        height={0}
        alt="grass"
        width={0}
        className="absolute top-25 left-10 hidden w-[30vh] opacity-30 md:block"
      ></img>

      <img
        src={"./mount-fuji.png"}
        height={0}
        alt="grass"
        width={0}
        className="absolute -right-2 -bottom-15 w-[49vh] opacity-45"
      ></img>
    </div>
  );
};
