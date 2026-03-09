"use client";
import { motion } from "motion/react";
import { memo, useEffect, useRef, useState } from "react";

const cards = [
  {
    heading: "Universal Compatibility",
    description:
      "Connect anything. CRMs, payment gateways, analytics tools, databases, internal services — if it has an API, it works.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        color="currentColor"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="size-8 stroke-white/70 stroke-1 md:size-6 lg:size-8 xl:size-10"
      >
        <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" />
        <path d="M20 5.69899C19.0653 5.76636 17.8681 6.12824 17.0379 7.20277C15.5385 9.14361 14.039 9.30556 13.0394 8.65861C11.5399 7.6882 12.8 6.11636 11.0401 5.26215C9.89313 4.70542 9.73321 3.19045 10.3716 2" />
        <path d="M2 11C2.7625 11.6621 3.83046 12.2682 5.08874 12.2682C7.68843 12.2682 8.20837 12.7649 8.20837 14.7518C8.20837 16.7387 8.20837 16.7387 8.72831 18.2288C9.06651 19.1981 9.18472 20.1674 8.5106 21" />
        <path d="M22 13.4523C21.1129 12.9411 20 12.7308 18.8734 13.5405C16.7177 15.0898 15.2314 13.806 14.5619 15.0889C13.5765 16.9775 17.0957 17.5711 14 22" />
      </svg>
    ),
  },
  {
    heading: "Instant Integration Generation",
    description:
      "Describe the workflow in plain English and the AI generates production-ready integration",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        color="currentColor"
        fill="none"
        stroke="#141B34"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-8 stroke-white/70 stroke-1 md:size-6 lg:size-8 xl:size-10"
      >
        <path d="M7.5 4.50012C5.84315 4.50012 4.5 5.84327 4.5 7.50012C4.5 8.06878 4.65822 8.60049 4.93304 9.05362C3.54727 9.31868 2.5 10.5371 2.5 12.0001C2.5 13.4631 3.54727 14.6816 4.93304 14.9466M7.5 4.50012C7.5 3.11941 8.61929 2.00012 10 2.00012C11.3807 2.00012 12.5 3.11941 12.5 4.50012V6.00012M7.5 4.50012C7.5 5.31803 7.89278 6.0442 8.5 6.50031M4.93304 14.9466C4.65822 15.3998 4.5 15.9315 4.5 16.5001C4.5 18.157 5.84315 19.5001 7.5 19.5001C7.5 20.8808 8.61929 22.0001 10 22.0001C11.3807 22.0001 12.5 20.8808 12.5 19.5001V18.0001M4.93304 14.9466C5.28948 14.3589 5.84207 13.9034 6.5 13.6708" />
        <path d="M17.5 9H15.5C14.5572 9 14.0858 9 13.7929 9.29289C13.5 9.58579 13.5 10.0572 13.5 11V13C13.5 13.9428 13.5 14.4142 13.7929 14.7071C14.0858 15 14.5572 15 15.5 15H17.5C18.4428 15 18.9142 15 19.2071 14.7071C19.5 14.4142 19.5 13.9428 19.5 13V11C19.5 10.0572 19.5 9.58579 19.2071 9.29289C18.9142 9 18.4428 9 17.5 9Z" />
        <path d="M15 15V17M18 15V17M15 7V9M18 7V9M13.5 10.5H11.5M13.5 13.5H11.5M21.5 10.5H19.5M21.5 13.5H19.5" />
      </svg>
    ),
  },
  {
    heading: "Self-Healing Workflows",
    description:
      "Smart retry logic, real-time error detection, and automated recovery keep your integrations running smoothly.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        color="currentColor"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-8 stroke-white/70 stroke-1 md:size-6 lg:size-8 xl:size-10"
      >
        <path d="M22 12C19.6 12 17.6667 10.6667 17 10H7C6.33333 10.6667 4.4 12 2 12L2.17082 12.3416C2.679 13.358 3.71779 14 4.8541 14H19.1459C20.2822 14 21.321 13.358 21.8292 12.3416L22 12Z" />
        <path d="M19 4C17.547 4 16.265 3.51128 15.3316 2.97766C14.3479 2.41529 13.8561 2.13411 13.6037 2.06705C13.3513 2 13.0153 2 12.3431 2H11.6569C10.9847 2 10.6487 2 10.3963 2.06705C10.1439 2.13411 9.65207 2.41529 8.66839 2.97766C7.735 3.51128 6.45303 4 5 4L5.17082 4.34164C5.679 5.35799 6.71779 6 7.8541 6H16.1459C17.2822 6 18.321 5.35799 18.8292 4.34164L19 4Z" />
        <path d="M17 10V6" />
        <path d="M7 10V6" />
        <path d="M19 22V14" />
        <path d="M5 22V14" />
        <path d="M3 22H21" />
        <path d="M10 22V19C10 17.8954 10.8954 17 12 17C13.1046 17 14 17.8954 14 19V22" />
      </svg>
    ),
  },
  {
    heading: "Developer-First Flexibility",
    description:
      "Edit generated workflows, inject custom logic, add conditions, or override decisions when needed.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        color="currentColor"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="size-8 stroke-white/70 stroke-1 md:size-6 lg:size-8 xl:size-10"
      >
        <path d="M19 12C19 11.1716 19.6716 10.5 20.5 10.5C21.3284 10.5 22 11.1716 22 12C22 12.8284 21.3284 13.5 20.5 13.5C19.6716 13.5 19 12.8284 19 12Z" />
        <path d="M2 12C2 11.1716 2.67157 10.5 3.5 10.5C4.32843 10.5 5 11.1716 5 12C5 12.8284 4.32843 13.5 3.5 13.5C2.67157 13.5 2 12.8284 2 12Z" />
        <path d="M13.7071 10.2929C13.4142 10 12.9428 10 12 10C11.0572 10 10.5858 10 10.2929 10.2929M13.7071 10.2929C14 10.5858 14 11.0572 14 12C14 12.9428 14 13.4142 13.7071 13.7071M13.7071 10.2929C13.7071 10.2929 13.7071 10.2929 13.7071 10.2929ZM10.2929 10.2929C10 10.5858 10 11.0572 10 12C10 12.9428 10 13.4142 10.2929 13.7071M10.2929 10.2929C10.2929 10.2929 10.2929 10.2929 10.2929 10.2929ZM10.2929 13.7071C10.5858 14 11.0572 14 12 14C12.9428 14 13.4142 14 13.7071 13.7071M10.2929 13.7071C10.2929 13.7071 10.2929 13.7071 10.2929 13.7071ZM13.7071 13.7071C13.7071 13.7071 13.7071 13.7071 13.7071 13.7071Z" />
        <path d="M20.7071 2.29289C20.4142 2 19.9428 2 19 2C18.0572 2 17.5858 2 17.2929 2.29289M20.7071 2.29289C21 2.58579 21 3.05719 21 4C21 4.94281 21 5.41421 20.7071 5.70711M20.7071 2.29289C20.7071 2.29289 20.7071 2.29289 20.7071 2.29289ZM17.2929 2.29289C17 2.58579 17 3.05719 17 4C17 4.94281 17 5.41421 17.2929 5.70711M17.2929 2.29289C17.2929 2.29289 17.2929 2.29289 17.2929 2.29289ZM17.2929 5.70711C17.5858 6 18.0572 6 19 6C19.9428 6 20.4142 6 20.7071 5.70711M17.2929 5.70711C17.2929 5.70711 17.2929 5.70711 17.2929 5.70711ZM20.7071 5.70711C20.7071 5.70711 20.7071 5.70711 20.7071 5.70711Z" />
        <path d="M6.70711 18.2929C6.41421 18 5.94281 18 5 18C4.05719 18 3.58579 18 3.29289 18.2929M6.70711 18.2929C7 18.5858 7 19.0572 7 20C7 20.9428 7 21.4142 6.70711 21.7071M6.70711 18.2929C6.70711 18.2929 6.70711 18.2929 6.70711 18.2929ZM3.29289 18.2929C3 18.5858 3 19.0572 3 20C3 20.9428 3 21.4142 3.29289 21.7071M3.29289 18.2929C3.29289 18.2929 3.29289 18.2929 3.29289 18.2929ZM3.29289 21.7071C3.58579 22 4.05719 22 5 22C5.94281 22 6.41421 22 6.70711 21.7071M3.29289 21.7071C3.29289 21.7071 3.29289 21.7071 3.29289 21.7071ZM6.70711 21.7071C6.70711 21.7071 6.70711 21.7071 6.70711 21.7071Z" />
        <path d="M5 12H10" />
        <path d="M14 12H19" />
        <path d="M12 10C12 8 12.8333 4 17 4" />
        <path d="M12 14C12 16 11.1667 20 7 20" />
      </svg>
    ),
  },
  {
    heading: "Continuous Monitoring & Insights",
    description:
      "Full visibility, zero guesswork.Track execution logs, performance metrics, failed events, and data sync health in real time.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        color="currentColor"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-8 stroke-white/70 stroke-1 md:size-6 lg:size-8 xl:size-10"
      >
        <path d="M7 14.9999C5.34315 14.9999 4 16.343 4 17.9999C4 19.6567 5.34315 20.9999 7 20.9999C8.65685 20.9999 10 19.6567 10 17.9999C10 16.343 8.65685 14.9999 7 14.9999Z" />
        <path d="M17 14.9999C15.3431 14.9999 14 16.343 14 17.9999C14 19.6567 15.3431 20.9999 17 20.9999C18.6569 20.9999 20 19.6567 20 17.9999C20 16.343 18.6569 14.9999 17 14.9999Z" />
        <path d="M14 17H10" />
        <path d="M22 12.9999C19.5434 11.7724 15.9734 10.9999 12 10.9999C8.02658 10.9999 4.45659 11.7724 2 12.9999" />
        <path d="M19 11.4999L17.9425 4.71233C17.7268 3.32807 16.2232 2.578 15.0093 3.24907L14.3943 3.58903C12.9019 4.414 11.0981 4.414 9.60574 3.58903L8.99074 3.24907C7.77676 2.578 6.27318 3.32808 6.05751 4.71233L5 11.4999" />
      </svg>
    ),
  },
  {
    heading: "Automatic API Understanding",
    description:
      "No more digging through documentation.The AI reads and understands API schemas, endpoints, auth requirements",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        color="currentColor"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-8 stroke-white/70 stroke-1 md:size-6 lg:size-8 xl:size-10"
      >
        <path d="M9 22C9.35984 22 10.6908 21.3926 12.0494 20.1778M12.0494 20.1778C13.2078 19.1419 14.3863 17.6643 15 15.7452C16.3333 11.5753 8.33333 15.7452 11 19.2201C11.3281 19.6476 11.6815 19.9601 12.0494 20.1778ZM12.0494 20.1778C13.6521 21.1259 15.5311 20.274 16.8041 19.2944C17.1932 18.995 17.3877 18.8453 17.5038 18.8919C17.62 18.9385 17.6878 19.2064 17.8236 19.7422C18.2581 21.4569 19.5415 22.841 21 20.6105" />
        <path d="M20 13L20 7.89072C20 6.17637 20 5.31919 19.732 4.63459C19.3013 3.53399 18.3902 2.66585 17.2352 2.25535C16.5168 2 15.6173 2 13.8182 2C10.6698 2 9.09563 2 7.83836 2.44686C5.81714 3.16523 4.22281 4.68448 3.46894 6.61052C3 7.80859 3 9.30864 3 12.3088L3 14.8859C3 17.9936 3 19.5474 3.8477 20.6265C4.09058 20.9356 4.37862 21.2101 4.70307 21.4416C5.07016 21.7034 5.48961 21.8804 6 22" />
        <path d="M3 12C3 10.159 4.49238 8.66667 6.33333 8.66667C6.99912 8.66667 7.78404 8.78333 8.43137 8.60988C9.00652 8.45576 9.45576 8.00652 9.60988 7.43136C9.78333 6.78404 9.66667 5.99912 9.66667 5.33333C9.66667 3.49238 11.1591 2 13 2" />
      </svg>
    ),
  },
];
export const BenefitsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const IntervalRef = useRef<NodeJS.Timeout | null>(null);
  const StartSequence = (startFrom: number) => {
    if (IntervalRef.current) clearInterval(IntervalRef.current);

    setActiveIndex(startFrom);

    IntervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 4000);
  };
  useEffect(() => {
    StartSequence(0);
    return () => {
      if (IntervalRef.current) clearInterval(IntervalRef.current);
    };
  }, []);
  return (
    <div className="mb-10 h-full w-full md:my-20">
      <div className="font-inter ml-5 text-[33px] text-white md:mt-[16vh] md:ml-10 md:text-[43px]">
        Benefits
      </div>
      <div className="mx-auto mt-[6vh] grid h-[270vh] w-[19rem] grid-cols-1 gap-3.5 md:h-[80vh] md:w-[41rem] md:grid-cols-3 md:grid-rows-2 lg:w-[49rem] xl:w-[59rem]">
        {cards.map((data, idx) => {
          return (
            <div
              onClick={() => StartSequence(idx)}
              key={idx}
              className="relative cursor-pointer bg-white/5"
            >
              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={
                  activeIndex === idx
                    ? {
                        opacity: [0, 1, 0, 1, 0, 1, 0, 1],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  delay: 0,
                  ease: "easeOut",
                }}
                className="absolute bottom-0 h-full w-full bg-linear-to-t from-emerald-300/20 to-transparent"
              ></motion.div>
              <Icon data={data.icon}></Icon>
              <Heading data={data.heading}></Heading>
              <Description data={data.description}></Description>
              <motion.div
                initial={{
                  filter: "grayscale(100%)",
                }}
                animate={
                  activeIndex === idx
                    ? {
                        filter: [
                          "grayscale(100%)",
                          "grayscale(0%)",
                          "grayscale(100%)",
                          "grayscale(0%)",
                          "grayscale(100%)",
                        ],
                        opacity: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  delay: 0,
                }}
                className="absolute top-[1px]"
              >
                <div className="h-3 w-[1px] bg-emerald-500"></div>
                <div className="absolute bottom-3 h-[1px] w-3 bg-emerald-500"></div>
              </motion.div>
              <motion.div
                initial={{
                  filter: "grayscale(100%)",
                }}
                animate={
                  activeIndex === idx
                    ? {
                        filter: [
                          "grayscale(100%)",
                          "grayscale(0%)",
                          "grayscale(100%)",
                          "grayscale(0%)",
                          "grayscale(100%)",
                        ],
                        opacity: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  delay: 0,
                }}
                className="absolute bottom-0"
              >
                <div className="h-3 w-[1px] bg-emerald-500"></div>
                <div className="h-[1px] w-3 bg-emerald-500"></div>
              </motion.div>
              <motion.div
                initial={{
                  filter: "grayscale(100%)",
                }}
                animate={
                  activeIndex === idx
                    ? {
                        filter: [
                          "grayscale(100%)",
                          "grayscale(0%)",
                          "grayscale(100%)",
                          "grayscale(0%)",
                          "grayscale(100%)",
                        ],
                        opacity: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  delay: 0,
                }}
                className="absolute right-0 bottom-[1px] rotate-180"
              >
                <div className="h-3 w-[1px] bg-emerald-500"></div>
                <div className="absolute bottom-3 h-[1px] w-3 bg-emerald-500"></div>
              </motion.div>
              <motion.div
                initial={{
                  filter: "grayscale(100%)",
                }}
                animate={
                  activeIndex === idx
                    ? {
                        filter: [
                          "grayscale(100%)",
                          "grayscale(0%)",
                          "grayscale(100%)",
                          "grayscale(0%)",
                          "grayscale(100%)",
                        ],
                        opacity: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  delay: 0,
                }}
                className="absolute top-0 right-0 rotate-180"
              >
                <div className="h-3 w-[1px] bg-emerald-500"></div>
                <div className="h-[1px] w-3 bg-emerald-500"></div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Heading = memo(({ data }: { data: string }) => {
  return (
    <div className="mt-[8vh] ml-4 text-[16px] font-medium text-white md:text-[14px] xl:text-lg">
      {data}
    </div>
  );
});

const Description = memo(({ data }: { data: string }) => {
  return (
    <div className="mx-4 mt-[0.5vh] text-[13px] text-neutral-400 md:text-[11px] xl:text-[13.5px]">
      {data}
    </div>
  );
});

const Icon = memo(({ data }: { data: React.ReactElement }) => {
  return <div className="m-[3vh] stroke-amber-50">{data}</div>;
});
