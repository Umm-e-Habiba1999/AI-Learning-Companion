interface HabitechAIBrandProps {
  className?: string;
}

export function HabitechAIBrand({ className }: HabitechAIBrandProps) {
  return (
    <div className="flex justify-center">
      <img
        src="/images/habitechai-logo.png"
        alt="HabitechAI"
        className={className ?? "h-10 w-auto object-contain"}
      />
    </div>
  );
}

export default HabitechAIBrand;
