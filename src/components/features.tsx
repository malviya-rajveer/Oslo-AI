"use client";
import { Frame_1 } from "./ui/frame-1";
import { Frame_2 } from "./ui/frame-2";
import { Frame_3 } from "./ui/frame-3";

export const Featurings = () => {
  return (
    <div className="relative flex h-[380vh] w-full flex-col md:h-[440vh]">
      <div className="h-[24vh] w-full bg-linear-to-t from-transparent to-green-200 opacity-7 md:sticky md:top-13"></div>
      <div className="md:sticky md:top-[16vh]">
        <Frame_1></Frame_1>
      </div>
      <div className="mt-[40vh] md:sticky md:top-[16vh]">
        <Frame_2></Frame_2>
      </div>
      <div className="md:sticky md:top-[16vh] md:mt-[40vh]">
        <Frame_3></Frame_3>
      </div>
    </div>
  );
};
