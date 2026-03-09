"use client";
import { motion } from "motion/react";
import { IconCheckbox } from "@tabler/icons-react";
import { SlidingNumber } from "./ui/sliding-number";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { start } from "repl";

export const PricingSection = () => {
  const [pricing, setPricing] = useState<boolean>(false);
  return (
    <div className="flex h-full w-full flex-col items-center gap-6 py-[5vh]">
      <div className="relative flex h-7 w-29 items-center justify-center rounded-full bg-linear-to-r from-neutral-800 to-neutral-400 p-[1px]">
        <h3 className="font-brand flex h-full w-full items-center justify-center rounded-full bg-linear-to-br from-black to-emerald-900/60 pt-1 text-[15px] text-white">
          PRICING PLANES
        </h3>
      </div>
      <h2 className="text-xl leading-3 md:text-3xl md:leading-10 lg:w-200 lg:text-4xl lg:leading-11">
        <div className="font-inter w- flex justify-center text-center leading-6 text-white md:leading-0">
          Check out our Planes from basic to primiume.
        </div>
        <br />
        <div className="font-inter mx-auto flex w-80 justify-center text-center leading-6 text-white/80 md:w-full md:leading-0">
          serving every one the best for themselves.
        </div>
      </h2>
      <button
        onClick={() => {
          setPricing(!pricing);
        }}
        className="relative mt-4 flex cursor-pointer items-center justify-center gap-3 rounded-full bg-neutral-800 px-5 py-1 text-[15px] text-white"
      >
        <div className="text-[13px] lg:text-[15px]">Monthly</div>{" "}
        <div className="text-[13px] lg:text-[15px]">Yearly</div>
        {pricing === false && (
          <motion.div
            layoutId="pricing_Option"
            className={cn(
              "absolute left-0 flex h-full w-19 items-center justify-center rounded-full bg-neutral-100 text-black",
              "text-[13px] lg:text-[15px]",
            )}
          >
            Monthly
          </motion.div>
        )}
        {pricing === true && (
          <motion.div
            layoutId="pricing_Option"
            className={cn(
              "absolute right-0 flex h-full items-center justify-center rounded-full bg-neutral-100 px-3 text-black",
              "text-[13px] lg:text-[15px]",
            )}
          >
            Yearly
          </motion.div>
        )}
      </button>

      <div className="font-inter grid grid-cols-1 items-center justify-center gap-4 md:flex md:gap-2 lg:gap-4">
        <Basic_Card></Basic_Card>
        <Enterprise_Card state={pricing}></Enterprise_Card>
        <Bussines_Card state={pricing}></Bussines_Card>
      </div>
    </div>
  );
};

const Enterprise_Card = ({ state }: { state: boolean }) => {
  return (
    <div className="relative h-120 bg-white/5 md:h-95 md:w-60 lg:h-100 lg:w-70">
      <div className="flex h-6 w-full items-center bg-yellow-50/90">
        <span className="ml-4 text-[12px] text-neutral-900">Recommended</span>
      </div>
      <div className="flex w-full flex-col p-4">
        <div className="text-[14px] text-white">Enterprise</div>
        <p className="py-1 text-[11px] text-neutral-300">
          Best for Big Companies
        </p>{" "}
        <div className="mt-3 flex text-2xl font-medium text-white">
          $
          {state === true ? (
            <SlidingNumber value={159}></SlidingNumber>
          ) : (
            <SlidingNumber value={89}></SlidingNumber>
          )}
          {state === false ? (
            <motion.span
              layoutId="EnterPrise_span"
              className="pt-3 pl-0.5 text-[10px]"
            >
              /monthly
            </motion.span>
          ) : (
            <motion.span
              layoutId="Enterprise_span"
              className="pt-3 pl-0.5 text-[10px]"
            >
              /yearly
            </motion.span>
          )}
        </div>{" "}
        <motion.button
          initial={{
            scale: 1,
          }}
          whileTap={{
            scale: [1, 0.97, 1],
          }}
          className="mt-3 cursor-pointer rounded-2xl bg-white px-10 py-1.5 text-[12px] font-medium text-black hover:bg-neutral-300"
        >
          Get Started
        </motion.button>
      </div>
      <div className="-mt-1 ml-4 h-px w-63 bg-linear-to-r from-transparent via-white/85 to-transparent"></div>

      <div className="flex w-full flex-col gap-1 px-4 pt-3 text-neutral-200">
        <div className="text-[12px] font-medium text-white">
          What you will get:
        </div>
        <Features text="Unlimited integrations"></Features>
        <Features text="Custom connectors & private APIs"></Features>
        <Features text="Advanced security & compliance"></Features>
        <Features text="Unlimited automation runs"></Features>
        <Features text="24/7 premium support"></Features>
        <Features text="Advanced analytics & audit logs"></Features>
      </div>
      <div className="absolute bottom-0 h-50 w-full bg-linear-to-b from-transparent via-emerald-300/15 to-yellow-50/70"></div>
    </div>
  );
};

const Basic_Card = () => {
  return (
    <div className="relative flex h-100 flex-col items-center bg-white/5 md:h-86 md:w-50 lg:h-87 lg:w-60">
      <div className="flex w-full flex-col p-4">
        <div className="text-[14px] text-white">Basic</div>
        <p className="py-1 text-[11px] text-neutral-300">
          Best for personal use
        </p>
        <div className="font pt-3 text-2xl font-medium text-white">Free</div>
        <motion.button
          initial={{
            scale: 1,
          }}
          whileTap={{
            scale: [1, 0.97, 1],
          }}
          className="mt-3 cursor-pointer rounded-2xl bg-white px-10 py-1.5 text-[12px] font-medium tracking-wide text-black hover:bg-neutral-300"
        >
          Get Started
        </motion.button>
      </div>
      <div className="-mt-1 h-px w-50 bg-linear-to-r from-transparent via-white/85 to-transparent"></div>

      <div className="flex w-full flex-col gap-1 px-4 pt-3 text-neutral-200">
        <div className="text-[12px] font-medium text-white">
          What you will get:
        </div>
        <Features text=" Up to 10 active integrations"></Features>
        <Features text="Basic API connections"></Features>
        <Features text="Webhook support"></Features>
        <Features text="Limited monthly automation runs"></Features>
        <Features text="Standard execution logs"></Features>
      </div>
      <div className="absolute bottom-0 h-50 w-full bg-linear-to-b from-transparent to-emerald-300/15"></div>
    </div>
  );
};

const Bussines_Card = ({ state }: { state: boolean }) => {
  return (
    <div className="relative flex h-100 flex-col items-center bg-white/5 md:h-86 md:w-50 lg:h-87 lg:w-60">
      <div className="flex w-full flex-col p-4">
        <div className="text-[14px] text-white">Business</div>
        <p className="py-1 text-[11px] text-neutral-300">
          Best for business owners
        </p>{" "}
        <div className="mt-3 flex text-2xl font-medium text-white">
          $
          {state === true ? (
            <SlidingNumber value={119}></SlidingNumber>
          ) : (
            <SlidingNumber value={59}></SlidingNumber>
          )}{" "}
          {state === false ? (
            <motion.span layoutId="span" className="pt-3 pl-0.5 text-[10px]">
              /monthly
            </motion.span>
          ) : (
            <motion.span layoutId="span" className="pt-3 pl-0.5 text-[10px]">
              /yearly
            </motion.span>
          )}
        </div>
        <motion.button
          initial={{
            scale: 1,
          }}
          whileTap={{
            scale: [1, 0.97, 1],
          }}
          className="mt-3 cursor-pointer rounded-2xl bg-white px-10 py-1.5 text-[12px] font-medium tracking-wide text-black hover:bg-neutral-300"
        >
          Get Started
        </motion.button>
      </div>
      <div className="-mt-1 h-px w-50 bg-linear-to-r from-transparent via-white/85 to-transparent"></div>

      <div className="flex w-full flex-col gap-1 px-4 pt-3 text-neutral-200">
        <div className="text-[12px] font-medium text-white">
          What you will get:
        </div>
        <Features text=" Up to 100 active integrations"></Features>
        <Features text="Advanced AI workflow "></Features>
        <Features text="Multi-step automation workflows"></Features>
        <Features text="Custom API integrations"></Features>
        <Features text="Priority support"></Features>
        <Features text="Team collaboration"></Features>
        {/* <Features text="Custom data mapping"></Features> */}
      </div>
      <div className="absolute bottom-0 h-50 w-full bg-linear-to-b from-transparent to-emerald-300/15"></div>
    </div>
  );
};
const Features = ({ text }: { text: string }) => {
  return (
    <div className="flex items-center gap-1 text-[11px] md:text-[10.5px] lg:text-[12px]">
      <IconCheckbox size={16}></IconCheckbox> {text}
    </div>
  );
};
