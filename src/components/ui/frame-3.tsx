"use client";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "./animated-number";

export const Frame_3 = () => {
  const [value, setValue] = useState(0);
  const [value2, setValue2] = useState(0);

  const [value3, setValue3] = useState(0);
  const [value4, setValue4] = useState(0);
  const [value5, setValue5] = useState(0);

  const ref = useRef<HTMLDivElement>(null);
  const InView = useInView(ref, {
    amount: 0.5,
    once: true,
  });

  if (InView && value === 0) {
    setValue(223);
    setValue2(300);
    setValue3(450);
    setValue4(140);
    setValue5(200);
  }

  return (
    <div
      ref={ref}
      className="relative grid h-[80vh] w-full grid-cols-1 md:flex"
    >
      <div className="h-75 w-40 md:h-full md:w-1/2">
        <motion.div
          initial={{ opacity: 0, translateX: -20 }}
          animate={InView ? { opacity: 1, translateX: 0 } : {}}
          transition={{
            duration: 0.5,
          }}
          className="bg-background mt-[40vh] ml-5 h-60 md:ml-10 md:w-110"
        >
          <p className="flex items-center gap-2 text-[12px] text-white/70">
            <span className="h-2 w-3 rounded-full bg-emerald-300"></span>{" "}
            Accuracy is the key
          </p>
          <h2
            className={cn(
              "font-inter mt-[1vh] w-60 text-white md:w-80 lg:w-90 xl:w-110",
              "text-[20px] lg:text-[32px] xl:text-[35px]",
              "leading-7 lg:leading-11",
            )}
          >
            Monitoring made easy with precise accuracy.
          </h2>{" "}
          <p className="mt-2 hidden w-70 text-[12px] leading-4.5 text-white/70 md:block lg:w-85 lg:text-sm lg:leading-6">
            Every product depends on integrations. Payments, CRMs, analytics,
            emails, databases.So Fasten your work flows with our AI and monitor
            on Dashboard
          </p>
        </motion.div>
      </div>
      <div className="bg-background relative z-0 flex h-[80vh] items-center justify-center overflow-hidden bg-linear-to-b from-[#FDFFE0] to-[#D6F4FD] md:h-full md:w-1/2">
        <img
          src={"./mount-fuji.png"}
          height={0}
          width={0}
          alt=""
          className="pointer-events-none absolute -bottom-10 -left-20 w-130 opacity-35"
        ></img>
        <motion.div
          initial={{ opacity: 0, translateX: 20 }}
          animate={InView ? { opacity: 1, translateX: 0 } : {}}
          transition={{
            duration: 0.5,
          }}
          className="relative z-30 h-100 w-110 scale-75 bg-black/87 lg:scale-85 xl:scale-90"
        >
          <div className="px-4 py-3 text-[12px] text-white/95">
            Oslo AI / API's / monitoring
          </div>
          <div className="mx-auto h-px w-105 bg-white/40"></div>
          <div className="mx-auto mt-2 flex h-9 w-105 gap-4 pl-2">
            <div className="flex gap-3">
              <div className="flex items-center justify-center gap-1 text-[12px] text-white/95">
                Overview{" "}
                <div className="flex size-4 items-center justify-center rounded-full bg-neutral-600 text-[10px]">
                  6
                </div>
              </div>
              <div className="flex items-center justify-center gap-1 text-[12px] text-white/95">
                Runtime checks{" "}
                <div className="flex size-4 items-center justify-center rounded-full bg-neutral-600 text-[10px]">
                  2
                </div>
              </div>{" "}
            </div>
          </div>
          <div className="mt-1 ml-3 flex h-12 w-70 gap-4 bg-neutral-50/20 pl-2 text-[15px] text-white">
            <div className="mt-1">&#x24D8;</div>{" "}
            <div className="mt-1 -translate-x-2 text-[12px] text-white/90">
              Latest Analysis completed 12 min ago.the execution time was 223ms
            </div>
          </div>
          <div className="relative mx-auto mt-2 flex w-105 gap-3">
            <div className="flex h-22 w-40 flex-col bg-neutral-50/10">
              <div className="flex items-center gap-1 p-2 text-[11px] text-white">
                <div className="size-3 rounded-full bg-green-200"></div>
                <div>Band Width</div>
              </div>
              <div className="h-px w-full bg-white/40">
                <AnimatedNumber
                  className="mt-3 ml-2 inline-flex items-center font-mono text-2xl font-light text-green-300"
                  springOptions={{
                    bounce: 0,
                    duration: 2000,
                  }}
                  value={value}
                />
                <span className="ml-0.5 text-green-300">ms</span>
              </div>
            </div>

            <div className="flex h-22 w-40 flex-col bg-neutral-50/10">
              <div className="flex items-center gap-1 p-2 text-[11px] text-white">
                <div className="size-3 rounded-full bg-fuchsia-300"></div>
                <div>Cached Data </div>
              </div>
              <div className="h-px w-full bg-white/40">
                <AnimatedNumber
                  className="mt-3 ml-2 inline-flex items-center font-mono text-2xl font-light text-fuchsia-300"
                  springOptions={{
                    bounce: 0,
                    duration: 2000,
                  }}
                  value={value2}
                />
                <span className="ml-0.5 text-fuchsia-300">ms</span>
              </div>
            </div>
          </div>
          <div className="relative mx-auto mt-2 flex w-105 flex-col gap-3">
            <div className="mt-0 h-px w-full bg-white/40"></div>
            <div className="ml-1 flex w-full items-center gap-8 bg-amber-100/0 text-white/90">
              <div>1.</div>
              <div className="flex items-center gap-1">Data Analysis</div>
              <div className="flex items-center gap-2 text-[14px]">
                <div className="size-2.5 translate-x-2 -translate-y-[1px] rounded-full bg-green-300"></div>
                <AnimatedNumber
                  className="inline-flex translate-x-1 items-center font-mono text-[14px] font-light text-green-300"
                  springOptions={{
                    bounce: 0,
                    duration: 2000,
                  }}
                  value={value3}
                />
                ms
              </div>
              <div className="border border-emerald-200 bg-emerald-300/50 px-2 py-1 text-[12px]">
                All clear
              </div>
            </div>
            <div className="mt-0 h-px w-full bg-white/40"></div>
            <div className="ml-1 flex w-full items-center gap-3 bg-amber-100/0 text-white/90">
              <div>2.</div>
              <div className="ml-5 flex items-center gap-1">Memory Cached</div>
              <div className="flex items-center gap-2 text-[14px]">
                <div className="size-2.5 translate-x-2 -translate-y-[1px] rounded-full bg-green-300"></div>
                <AnimatedNumber
                  className="inline-flex translate-x-1 items-center font-mono text-[14px] font-light text-green-300"
                  springOptions={{
                    bounce: 0,
                    duration: 2000,
                  }}
                  value={value4}
                />
                ms
              </div>
              <div className="ml-5 border border-emerald-200 bg-emerald-300/50 px-2 py-1 text-[12px]">
                All clear
              </div>
            </div>
            <div className="mt-0 h-px w-full bg-white/40"></div>
            <div className="ml-1 flex w-full items-center gap-2 bg-amber-100/0 text-white/90">
              <div>3.</div>
              <div className="ml-6 flex items-center gap-1">Payment Gatway</div>
              <div className="flex items-center gap-2 text-[14px]">
                <div className="size-2.5 translate-x-2 -translate-y-[1px] rounded-full bg-green-300"></div>
                <AnimatedNumber
                  className="inline-flex translate-x-1 items-center font-mono text-[14px] font-light text-green-300"
                  springOptions={{
                    bounce: 0,
                    duration: 2000,
                  }}
                  value={value5}
                />
                ms
              </div>
              <div className="ml-6 border border-emerald-200 bg-emerald-300/50 px-2 py-1 text-[12px]">
                All clear
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
