import { cn } from "@/lib/utils";
import { delay, motion } from "motion/react";
import { del } from "motion/react-client";

const sakura_leafs = [
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 1,
    className: " right-200",
    ImagclassName: "size-6 rotate-160",
    delay: 8,
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 85 66 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -354 347 C -468 337 -437 441 -319 380 C -259 330 -293 284 -344 294 C -541 309 -590 506 -753 541")`,
    duration: 4,
    delay: 8,
    className: " right-100 opactiy-80",
    ImagclassName: "size-6 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 85 66 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -354 347 C -468 337 -437 441 -319 380 C -259 330 -293 284 -344 294 C -541 309 -590 506 -753 541")`,
    duration: 6,
    delay: 8,
    className: " -right-10 opacity-60 top-30 ",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path(" M 175 2 C 83 98 187.6667 127.3333 123 201 C -8 248 53 351.6667 -42 460 C -152 466 -72 627 -96 688")`,
    duration: 6,
    delay: 0,
    className: "right-140 opacity-70 top-0 ",
    ImagclassName: "size-6 rotate-160",
  },
  {
    offsetPath: `path(" M 175 2 C 83 98 187.6667 127.3333 123 201 C -8 248 53 351.6667 -42 460 C -152 466 -72 627 -96 688")`,
    duration: 4,
    delay: 1,
    className: "right-160 top-0 ",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path(" M 175 2 C 83 98 187.6667 127.3333 123 201 C -8 248 53 351.6667 -42 460 C -152 466 -72 627 -96 688")`,
    duration: 5,
    delay: 1,
    className: "right-200 top-0 ",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 6,
    className: "right-20 ",
    ImagclassName: "size-6 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 85 66 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -354 347 C -468 337 -437 441 -354 358 C -335 339 -373 309 -407 316 C -541 309 -590 506 -780 488")`,
    duration: 6,
    className: "",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 6,
    delay: 4,
    className: "",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 6,
    className: "",
    ImagclassName: "size-6 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 6,
    className: "",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 85 66 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -354 347 C -468 337 -437 441 -319 380 C -259 330 -293 284 -344 294 C -541 309 -590 506 -753 541")`,
    duration: 4.5,
    className: "-right-30",
    delay: 0,
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 85 66 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -354 347 C -468 337 -437 441 -319 380 C -259 330 -293 284 -344 294 C -541 309 -590 506 -753 541")`,
    duration: 6,
    className: " -top-10   right-0",
    ImagclassName: "size-8 rotate-160",
    delay: 3,
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 6,
    className: "",
    delay: 0.7,
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 85 66 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -354 347 C -468 337 -437 441 -319 380 C -259 330 -293 284 -344 294 C -541 309 -590 506 -753 541")`,
    duration: 6,
    delay: 2,
    className: "-right-10 top-30 ",
    ImagclassName: "size-8 rotate-160",
  },

  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 4,
    className: "right-20 ",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 85 66 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -354 347 C -468 337 -437 441 -354 358 C -335 339 -373 309 -407 316 C -541 309 -590 506 -780 488")`,
    duration: 6,
    delay: 3,
    className: "",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 6,
    delay: 2,
    className: "",
    ImagclassName: "size-8 rotate-160",
  },
  {
    offsetPath: `path("M 176 1 C 104 11 136 59 86 69 C 15 77 24 155 -27 148 C -87 144 -77 236 -173 255 C -190 248 -226 319 -347 348 C -468 337 -437 441 -504 451 C -567 469 -616 422 -724 530")`,
    duration: 6,
    delay: 4,
    className: "",
    ImagclassName: "size-8 rotate-160",
  },
];

export const Sakura_leafs = () => {
  return (
    <div className="pointer-events-none absolute top-[20vh] z-60 h-[85vh] w-full overflow-hidden">
      {sakura_leafs.map((data, idx) => {
        return (
          <motion.div
            key={idx}
            initial={{
              offsetDistance: "0%",
            }}
            animate={{
              offsetDistance: "100%",
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              delay: data.delay,
            }}
            className={cn("absolute -top-2 right-50 z-50", data.className)}
            style={{
              offsetPath: data.offsetPath,
            }}
          >
            <img
              src="./sakura-leaf.png"
              alt=""
              className="size-6 rotate-160 md:size-8"
            />
          </motion.div>
        );
      })}
    </div>
  );
};
