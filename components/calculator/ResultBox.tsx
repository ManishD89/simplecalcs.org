interface ResultBoxProps {
  label: string;
  value: string | number;
  className?: string;
}

export function ResultBox({ label, value, className = "" }: ResultBoxProps) {
  return (
    <div className={`bg-primary/5 rounded-lg p-6 border-2 border-primary/20 ${className}`}>
      <p className="text-sm font-medium text-muted-foreground mb-2">{label}</p>
      <p className="text-3xl sm:text-4xl font-bold text-primary">{value}</p>
    </div>
  );
}
