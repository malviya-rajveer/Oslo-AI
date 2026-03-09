"use client";
import { cn } from "@/lib/utils";
import { useInView, motion, useAnimate, AnimationSequence } from "motion/react";
import { useEffect, useRef } from "react";

export const Frame_2 = () => {
  const ref = useRef<HTMLDivElement>(null);
  const InView = useInView(ref, { amount: 0.6, once: true });
  const [scope, animate] = useAnimate();
  const blurSequence: AnimationSequence = [
    [
      ".blur-track-1",
      { opacity: 1, filter: "blur(0px)" },
      { duration: 0.3, ease: "easeInOut", delay: 0.5 },
    ],
    [
      ".blur-track-2",
      { opacity: 1, filter: "blur(0px)" },
      { duration: 0.3, ease: "easeInOut" },
    ],
    [
      ".blur-track-3",
      { opacity: 1, filter: "blur(0px)" },
      { duration: 0.3, ease: "easeInOut" },
    ],
    [
      ".blur-track-4",
      { opacity: 1, filter: "blur(0px)" },
      { duration: 0.3, ease: "easeInOut" },
    ],
    [
      ".blur-track-5",
      { opacity: 1, filter: "blur(0px)" },
      { duration: 0.3, ease: "easeInOut" },
    ],
    [
      ".blur-track-6",
      { opacity: 1, filter: "blur(0px)" },
      { duration: 0.3, ease: "easeInOut" },
    ],
    [
      ".blur-track-7",
      { opacity: 1, filter: "blur(0px)" },
      { duration: 0.3, ease: "easeInOut" },
    ],
  ];
  const StarAnimation = () => {
    animate(blurSequence);
  };
  useEffect(() => {
    if (InView) {
      StarAnimation();
    }
  }, [InView]);

  const codeSnippet = `
describe('Integration API Configuration', () => {
  test('connects to external service successfully', () => {
    // endpoint configuration + authentication headers
  })
})
`;

  return (
    <div
      ref={ref}
      className="relative grid h-[80vh] w-full grid-cols-1 md:flex"
    >
      <div className="h-18 w-full bg-transparent md:h-full md:w-1/2">
        <motion.div
          initial={{
            opacity: 0,
            translateX: -15,
          }}
          animate={
            InView
              ? {
                  opacity: 1,
                  translateX: 0,
                }
              : {}
          }
          transition={{
            duration: 0.5,
          }}
          className="bg-background ml-5 h-60 md:mt-[40vh] md:ml-10 md:w-full"
        >
          <p className="flex items-center gap-2 text-[12px] text-white/70">
            <span className="h-2 w-3 rounded-full bg-emerald-300"></span>{" "}
            Intelligent API's
          </p>
          <h2
            className={cn(
              "font-inter mt-[1vh] text-white md:w-110",
              "text-[20px] lg:text-[32px] xl:text-[35px]",
              "leading-11",
            )}
          >
            API's faster like never before.
          </h2>
          <p
            className={cn(
              "hidden w-75 leading-6 text-white/70 md:block lg:mt-2 lg:w-85",
              "text-[12px] lg:text-[14px] xl:text-sm",
            )}
          >
            Our AI understands APIs like a senior engineer.So Fasten your work
            flows with our AI and monitor on dashboard.
          </p>
        </motion.div>
      </div>
      <div className="bg-background relative z-0 flex h-[80vh] w-full items-center justify-center overflow-hidden bg-linear-to-b from-[#FDFFE0] to-[#D6F4FD] md:h-full md:w-1/2">
        <img
          src={"./clouds.png"}
          height={0}
          width={0}
          alt=""
          className="pointer-events-none absolute -bottom-30 w-full opacity-35"
        ></img>
        <motion.div
          ref={scope}
          initial={{
            opacity: 0,
            translateX: 15,
          }}
          animate={
            InView
              ? {
                  opacity: 1,
                  translateX: 0,
                }
              : {}
          }
          transition={{
            duration: 0.5,
          }}
          className="z-30 h-95 w-full scale-80 overflow-hidden bg-black/87 md:w-100 md:scale-80 lg:scale-87 xl:scale-95"
        >
          <div className="translate-x-2 p-2 text-[15px] text-white/95">
            Aslo AI / Docs / API’s
          </div>
          <div className="mx-auto h-px w-95 bg-white/70"></div>
          <div className="pt-2 pl-3">
            <motion.h3
              initial={{
                opacity: 0,
                filter: "blur(10px)",
              }}
              className="blur-track-1 text-[15px] text-white/95"
            >
              Integration API workflow triggered
            </motion.h3>
            <motion.p
              initial={{
                opacity: 0,
                filter: "blur(10px)",
              }}
              className="blur-track-2 pt-1 text-[13px] text-white/68"
            >
              Pipeline created for commit{" "}
              <span className="bg-neutral-400 px-1">
                integrate-external-api
              </span>{" "}
              into{" "}
              <span className="bg-[#73FFAE]/32 px-1 text-green-100">main</span>
            </motion.p>
            <motion.div
              initial={{
                opacity: 0,
                filter: "blur(10px)",
              }}
              className="blur-track-3 relative w-80 pt-2 text-[13px] text-white/97"
            >
              Overview 3 Commits 1 Integration 4 Changes
              <div className="absolute right-24 h-0.5 w-18 rounded-2xl bg-white"></div>
            </motion.div>
            <div className="flex flex-col pt-3">
              <motion.div
                initial={{
                  opacity: 0,
                  filter: "blur(10px)",
                }}
                className="blur-track-4 flex w-full gap-2"
              >
                <div className="flex size-7 items-center justify-center rounded-full border border-neutral-200 bg-neutral-500">
                  <h3 className="font-brand pt-0.5 text-lg text-white">A</h3>
                </div>
                <div className="w-80 text-[12px] text-white">
                  Aslo AI{" "}
                  <span className="text-neutral-400">
                    started integration process on
                  </span>{" "}
                  backend-service{" "}
                  <span className="text-neutral-400">2 minutes ago</span>
                </div>
              </motion.div>
              <motion.div
                initial={{
                  opacity: 0,
                  filter: "blur(10px)",
                }}
                className="blur-track-5 pt-2 pl-8 text-[13px]"
              >
                <div className="text-[#5BCFD7]">View integration details</div>
                <div className="text-white/90">integration_api.js</div>
              </motion.div>
              <motion.div
                initial={{
                  opacity: 0,
                  filter: "blur(10px)",
                }}
                className="blur-track-6 mt-2 ml-8 h-30 w-70 bg-[#4E4E4E] p-3 text-[11px] leading-5 text-white"
              >
                {codeSnippet}
              </motion.div>
              <motion.div
                initial={{
                  opacity: 0,
                  filter: "blur(10px)",
                }}
                className="blur-track-7 mt-3 flex w-full gap-2"
              >
                <div className="flex size-7 items-center justify-center rounded-full border border-neutral-200 bg-neutral-500">
                  <h3 className="font-brand pt-0.5 text-lg text-white">A</h3>
                </div>
                <div className="w-80 text-[12px] text-white">
                  Aslo AI{" "}
                  <span className="text-neutral-400">
                    A required integration configuration for the has
                  </span>{" "}
                  user endpoint{" "}
                  <span className="text-neutral-400">2 minutes ago</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
