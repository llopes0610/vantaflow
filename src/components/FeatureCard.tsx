type Props = {
  title: string;
  description: string;
};

export default function FeatureCard({ title, description }: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-4 shadow-[0_16px_40px_-30px_rgba(0,0,0,0.65)] backdrop-blur-xl">
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="mt-1 text-sm text-white/80">{description}</div>
    </div>
  );
}
