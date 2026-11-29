export function Column({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[120svh] flex-col items-center sm:min-h-screen">
      <div className="w-full max-w-xl px-5 pt-12 pb-32 sm:px-8 sm:pt-32 sm:pb-48">
        {children}
      </div>
    </div>
  );
}
