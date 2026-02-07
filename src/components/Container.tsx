export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 [padding-left:calc(env(safe-area-inset-left)+16px)] [padding-right:calc(env(safe-area-inset-right)+16px)]">
      {children}
    </div>
  );
}
