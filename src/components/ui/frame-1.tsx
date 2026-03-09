"use client";
import { cn } from "@/lib/utils";
import { IconLoader2, IconX } from "@tabler/icons-react";
import { AnimationSequence } from "motion";
import { useInView, motion, useAnimate } from "motion/react";
import { useEffect, useRef } from "react";

export const Frame_1 = () => {
  const [scope, animate] = useAnimate();

  const ref = useRef<HTMLDivElement>(null);
  const InView = useInView(ref, {
    amount: 0.5,
    once: true,
  });
  const completed_sequence: AnimationSequence = [
    [".circle-1", { opacity: 1 }, { duration: 0.3, delay: 1 }],
    [
      ".tick-path-1",
      { opacity: 1, pathLength: 1 },
      { duration: 0.6, type: "tween", ease: "easeInOut" },
    ],
    [".step-connector-1", { translateX: 0 }, { duration: 0.7 }],
    [".circle-2", { opacity: 1 }, { duration: 0.3, delay: 0.3 }],
    [
      ".tick-path-2",
      { opacity: 1, pathLength: 1 },
      { duration: 0.6, type: "tween", ease: "easeInOut" },
    ],
    [".step-connector-2", { translateX: 0 }, { duration: 0.7 }],
    [".circle-3", { opacity: 1 }, { duration: 0.3, delay: 0.3 }],
    [
      ".tick-path-3",
      { opacity: 1, pathLength: 1 },
      { duration: 0.6, type: "tween", ease: "easeInOut" },
    ],
  ];
  const running_sequence: AnimationSequence = [
    [".runnuing-circle-1", { opacity: 1 }, { duration: 0.3, delay: 1 }],
    [
      ".tick-path-1",
      { opacity: 1, pathLength: 1 },
      { duration: 0.6, type: "tween", ease: "easeInOut" },
    ],
    [".step-connector-1", { translateX: 0 }, { duration: 0.7 }],
    [".running-circle-2", { opacity: 1 }, { duration: 0.3 }],

    [".loader-div", { opacity: 1 }, { duration: 0.1 }],

    [".loader", { rotate: 360 * 10 }, { duration: 10 }],
  ];
  const failed_sequence: AnimationSequence = [
    [".running-circle-1", { opacity: 1 }, { duration: 0.3, delay: 1 }],
    [
      ".tick-path-1",
      { opacity: 1, pathLength: 1 },
      { duration: 0.6, type: "tween", ease: "easeInOut" },
    ],
    [".step-connector-1", { translateX: 0 }, { duration: 0.7 }],
    [".failed-circle", { opacity: 1 }, { duration: 0.3 }],

    [".cross-svg", { opacity: 1 }, { duration: 0.2 }],
    [".cross", { pathLength: 1 }, { duration: 0.3 }],
  ];

  const CompleteStepAnimation = () => {
    (animate(completed_sequence),
      animate(running_sequence),
      animate(failed_sequence));
  };

  useEffect(() => {
    if (InView) {
      CompleteStepAnimation();
    }
  }, [InView]);

  return (
    <div
      ref={ref}
      className="relative grid h-[80vh] w-full grid-cols-1 md:flex"
    >
      <div className="md:h-full md:w-1/2">
        <motion.div
          initial={{ opacity: 0, translateX: -20 }}
          animate={InView ? { opacity: 1, translateX: 0 } : {}}
          transition={{
            duration: 0.5,
          }}
          className="ml-5 md:mt-[40vh] md:ml-10"
        >
          <p className="flex items-center gap-2 text-[12px] text-white/70">
            <span className="h-2 w-3 rounded-full bg-emerald-300"></span> Fast
            growing businesses
          </p>
          <h2
            className={cn(
              "font-inter mt-[1vh] w-65 text-white md:w-full xl:w-110",
              "text-[20px] lg:text-[32px] xl:text-[35px]",
              "pb-2 leading-7 md:pb-0 lg:leading-11",
            )}
          >
            Integrations shouldn’t slow innovation.
          </h2>
          <p className="mt-2 hidden w-68 text-[12px] leading-5 text-white/70 md:block md:w-70 lg:w-85 lg:text-sm lg:leading-6">
            Every product depends on integrations. Payments, CRMs, analytics,
            emails, databases.So Fasten your work flows with our AI and monitor
            on Dashboard
          </p>
        </motion.div>
      </div>
      <div className="bg-background relative z-0 flex h-[80vh] items-center justify-center overflow-hidden bg-linear-to-b from-[#FDFFE0] to-[#D6F4FD] md:h-full md:w-1/2">
        <img
          src={"./house-mountain.png"}
          height={0}
          width={0}
          alt=""
          className="pointer-events-none absolute -bottom-30 -left-20 w-90 opacity-35"
        ></img>
        <motion.div
          initial={{ opacity: 0, translateX: 20 }}
          animate={InView ? { opacity: 1, translateX: 0 } : {}}
          transition={{
            duration: 0.5,
          }}
          className="relative z-30 h-100 w-110 scale-75 bg-black/87 md:scale-80 xl:scale-90"
        >
          <div className="px-4 py-3 text-[12px] text-white/95">
            Oslo AI / workFlow / Intigrations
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
                Runs{" "}
                <div className="flex size-4 items-center justify-center rounded-full bg-neutral-600 text-[10px]">
                  2
                </div>
              </div>{" "}
              <div className="flex items-center justify-center gap-1 text-[12px] text-white/95">
                Workflows{" "}
                <div className="flex size-4 items-center justify-center rounded-full bg-neutral-600 text-[10px]">
                  6
                </div>
                <div className="flex items-center justify-center gap-1 text-[12px] text-white/95">
                  Activity{" "}
                  <div className="flex size-4 items-center justify-center rounded-full bg-neutral-600 text-[10px]">
                    6
                  </div>
                </div>{" "}
              </div>
            </div>
            <div className="border border-2 border-[#322D13] bg-[#241E10] px-2.5 py-1 text-[15px] text-[#B7973A]">
              1 Active issue
            </div>
          </div>
          <div className="mx-auto mt-2 h-px w-105 bg-white/40"></div>
          <div className="mx-auto mt-2 flex w-105 gap-4 pl-2 text-[15px] text-white">
            <div className="">Status</div>
            <div className="ml-13">Progress</div>
            <div className="ml-13">Triggerd By</div>
          </div>
          <div className="relative flex w-105">
            <div className="absolute top-2 left-2.5 h-px w-full bg-white/40"></div>
            <div className="absolute top-16 left-2.5 h-px w-full bg-white/40"></div>
            <div className="absolute top-32 left-2.5 h-px w-full bg-white/40"></div>
            <div className="absolute top-46 left-2.5 h-px w-full bg-white/40"></div>
            <div className="mt-6 ml-4 flex h-full w-20 flex-col gap-8 text-[13px]">
              <div className="flex w-18 items-center justify-center bg-emerald-700/50 py-1 text-emerald-200">
                Completed{" "}
              </div>
              <div className="flex w-16 items-center justify-center bg-yellow-800/40 py-1 text-yellow-200">
                Running
              </div>
              <div className="flex w-18 items-center justify-center bg-emerald-700/50 py-1 text-emerald-200">
                Completed
              </div>
              <div className="bg-emerald-00 flex w-11 items-center justify-center bg-red-400/50 py-1 text-red-100">
                Failed
              </div>
            </div>
            <motion.div ref={scope} className="relative w-30 translate-x-0">
              <Progress_Plain_Circles className="absolute inset-y-7 left-6 flex h-4.5 w-20 gap-[1px]"></Progress_Plain_Circles>
              <Progress_Plain_Circles className="absolute inset-y-22.5 left-6.5 flex h-4.5 w-20 gap-[1.5px]"></Progress_Plain_Circles>
              <Progress_Plain_Circles className="absolute inset-y-37 left-6 flex h-4.5 w-20 gap-[1px]"></Progress_Plain_Circles>
              <Progress_Plain_Circles className="absolute inset-y-51.5 left-6.5 flex h-4.5 w-20 gap-[1px]"></Progress_Plain_Circles>
              <Complete_step></Complete_step>
              <Running_Process></Running_Process>
              <Complete_step className="absolute inset-y-37 left-6 flex h-4.5 w-20 gap-[1px]"></Complete_step>
              <Failed_Process></Failed_Process>
            </motion.div>
            <div className="ml-10 flex h-60 w-40 flex-col gap-8">
              <div className="mt-6.5 flex items-center gap-1">
                <div className="flex size-4.5 items-center justify-center rounded-full bg-red-600/40 text-[12px] text-white">
                  P
                </div>
                <div className="text-[13px] text-white/90">Payment service</div>
              </div>
              <div className="mt-2.5 flex items-center gap-1">
                <div className="flex size-4.5 items-center justify-center rounded-full bg-fuchsia-500/40 text-[12px] text-white">
                  E
                </div>
                <div className="text-[13px] text-white/90">Automated Email</div>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <div className="flex size-4.5 items-center justify-center rounded-full bg-violet-400/40 text-[12px] text-white">
                  A
                </div>
                <div className="text-[13px] text-white/90">Analytics</div>
              </div>
              <div className="mt-2.5 flex items-center gap-1">
                <div className="flex size-4.5 items-center justify-center rounded-full bg-lime-600/40 text-[12px] text-white">
                  C
                </div>
                <div className="text-[13px] text-white/90">CRM</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const Complete_step = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "absolute inset-y-7 left-6 flex h-4.5 w-20 gap-[1px]",
        className,
      )}
    >
      <motion.div
        initial={{
          opacity: 0,
        }}
        className="circle-1 flex size-4.5 items-center rounded-full border border-emerald-300 bg-emerald-600"
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="icon-tabler icons-tabler-outline icon-tabler-check"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path
            className="tick-path-1"
            initial={{
              opacity: 0,
              pathLength: 0,
            }}
            d="M5 12l5 5l10 -10"
          />
        </motion.svg>
      </motion.div>
      <div className="relative mt-[6.5px] h-[2px] w-3 overflow-clip">
        <motion.div
          initial={{ translateX: -15 }}
          className="step-connector-1 absolute inset-0 bg-emerald-400"
        ></motion.div>
      </div>
      <motion.div
        initial={{
          opacity: 0,
        }}
        className="circle-2 flex size-4.5 items-center rounded-full border border-emerald-300 bg-emerald-600"
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="icon-tabler icons-tabler-outline icon-tabler-check"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path
            className="tick-path-2"
            initial={{
              opacity: 0,
              pathLength: 0,
            }}
            d="M5 12l5 5l10 -10"
          />
        </motion.svg>
      </motion.div>
      <div className="relative mt-[6.5px] h-[2px] w-3 overflow-clip">
        <motion.div
          initial={{ translateX: -15 }}
          className="step-connector-2 absolute inset-0 bg-emerald-400"
        ></motion.div>
      </div>
      <motion.div
        initial={{
          opacity: 0,
        }}
        className="circle-3 flex size-4.5 items-center rounded-full border border-emerald-300 bg-emerald-600"
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="icon-tabler icons-tabler-outline icon-tabler-check"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path
            className="tick-path-3"
            initial={{
              pathLength: 0,
            }}
            d="M5 12l5 5l10 -10"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
};

const Running_Process = () => {
  return (
    <div className="absolute inset-y-22.5 left-6 flex h-4.5 w-20 gap-[1px]">
      <motion.div
        initial={{
          opacity: 0,
        }}
        className="runnuing-circle-1 flex size-4.5 items-center rounded-full border border-amber-300 bg-yellow-800/40"
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="icon icon-tabler icons-tabler-outline icon-tabler-check"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path
            initial={{
              opacity: 0,
              pathLength: 0,
            }}
            className="tick-path-1"
            d="M5 12l5 5l10 -10"
          />
        </motion.svg>
      </motion.div>
      <div className="relative mt-[6.5px] h-[2px] w-3 overflow-clip">
        <motion.div
          initial={{ translateX: -15 }}
          className="step-connector-1 absolute inset-0 bg-yellow-800/40"
        ></motion.div>
      </div>
      <motion.div
        initial={{
          opacity: 0,
        }}
        className="running-circle-2 flex size-4.5 items-center justify-center rounded-full border border-amber-300 bg-yellow-800/40"
      >
        <motion.div
          initial={{
            opacity: 0,
          }}
          className="loader-div"
        >
          <IconLoader2
            size={12}
            strokeWidth={3}
            className="loader stroke-white/80"
          ></IconLoader2>
        </motion.div>
      </motion.div>
    </div>
  );
};

const Failed_Process = () => {
  return (
    <div className="absolute inset-y-51.5 left-6 flex h-4.5 w-20 gap-[1px]">
      <motion.div
        initial={{
          opacity: 0,
        }}
        className="running-circle-1 flex size-4.5 items-center rounded-full border border-emerald-300 bg-emerald-600"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="icon icon-tabler icons-tabler-outline icon-tabler-check"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path
            initial={{
              opacity: 0,
              pathLength: 0,
            }}
            className="tick-path-1"
            d="M5 12l5 5l10 -10"
          />
        </svg>
      </motion.div>
      <div className="relative mt-[6.5px] h-[2px] w-3 overflow-clip">
        <motion.div
          initial={{ translateX: -15 }}
          className="step-connector-1 absolute inset-0 bg-red-400"
        ></motion.div>
      </div>
      <motion.div
        initial={{
          opacity: 0,
        }}
        className="failed-circle flex size-4.5 items-center justify-center rounded-full border border-red-200 bg-red-400/80"
      >
        <motion.svg
          initial={{ opacity: 0 }}
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="cross-svg icon icon-tabler icons-tabler-outline icon-tabler-x scale-75 stroke-white"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path
            className="cross"
            initial={{ pathLength: 0 }}
            d="M18 6l-12 12"
          />
          <motion.path
            className="cross"
            initial={{ pathLength: 0 }}
            d="M6 6l12 12"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
};

const Progress_Plain_Circles = ({ className }: { className: string }) => {
  return (
    <div className={cn(className)}>
      <div className="circle-1 flex size-4.5 items-center rounded-full bg-neutral-600"></div>
      <div className="relative mt-[6.5px] h-[2px] w-3 overflow-clip">
        <div className="step-connector-1 absolute inset-0 bg-neutral-600"></div>
      </div>
      <div className="circle-2 flex size-4.5 items-center rounded-full bg-neutral-600"></div>
      <div className="relative mt-[6.5px] h-[2px] w-3 overflow-clip">
        <div className="step-connector-2 absolute inset-0 bg-neutral-600"></div>
      </div>
      <div className="circle-3 flex size-4.5 items-center rounded-full bg-neutral-600"></div>
    </div>
  );
};
