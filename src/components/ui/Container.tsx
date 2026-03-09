export const Container = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative flex h-full w-full flex-col items-center selection:bg-emerald-300/50 md:w-[45rem] lg:w-[54rem] xl:w-[64rem]">
      {children}

      <div className="absolute left-0 z-200 h-full w-px bg-neutral-700"></div>
      <div className="absolute right-0 z-200 h-full w-px bg-neutral-700"></div>
    </div>
  );
};
