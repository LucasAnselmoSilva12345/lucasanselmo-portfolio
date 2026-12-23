interface TechnologiesCardProps {
  icon: React.ReactNode;
  name: string;
}

export function TechnologiesCard({ icon, name }: TechnologiesCardProps) {
  return (
    <div className="py-4 flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white text-slate-900 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-500 hover:shadow-md">
      {icon}
      <span className="text-base font-nunito font-semibold">{name}</span>
    </div>
  );
}
