
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DepartmentCard({
  title,
  description,
  path,
  icon: Icon,
  accentClass,
}) {
  const accentStyles = {
    emerald: 'text-[#155D55] bg-[#E3F0E7]',
    sky: 'text-[#398CA5] bg-[#EAF0FA]',
    amber: 'text-[#718A43] bg-[#F4F8E9]',
  };

  const iconStyle =
    accentStyles[accentClass] || accentStyles.emerald;

  return (
    <div className="flex h-full flex-col border-l-[3px] border-[#287C68] pl-6 transition-all duration-500 group-hover:border-[#D9EAA9] sm:pl-8 rounded-lg">
      <div
        className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${iconStyle}`}
      >
        {Icon && <Icon className="h-5 w-5" strokeWidth={1.7} />}
      </div>

      <h3 className="text-xl font-semibold tracking-tight text-[#103F3E] sm:text-2xl">
        {title}
      </h3>

      <p className="mt-4 flex-1 text-sm leading-7 text-[#637C78] sm:text-base">
        {description}
      </p>

      <Link
        to={path}
        className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#287C68] transition-all duration-300 hover:gap-3 hover:text-[#103F3E]"
      >
        Learn more
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
