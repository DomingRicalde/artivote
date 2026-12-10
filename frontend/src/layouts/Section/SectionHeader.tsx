import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export const SectionHeader = ({
    title,
    subtitle,
    linkText,
    icon,
}: {
    title: string;
    subtitle: string;
    linkText: string;
    icon?: React.ReactNode;
}) => {
    return (
        <>
            <div className="flex flex-col gap-1">
                {/* Section header content */}
                <div className="flex flex-row items-center gap-4">
                    {icon && (
                        <div className="flex items-center justify-center text-(--color-violet-deep) w-8 h-8 bg-(--color-violet)/15 rounded-lg">
                            {icon}
                        </div>
                    )}
                    <div className="text-2xl text-(--color-ink) font-(family-name:--font-display) font-bold">
                        {title}
                    </div>
                </div>

                {/* Section header description */}
                <div className="flex flex-row items-center justify-between">
                    <p className="text-sm text-gray-500">{subtitle}</p>
                    <Link
                        to="/designs"
                        className="text-xs flex flex-row items-center gap-2 text-(--color-violet) hover:text-(--color-violet-deep) font-bold"
                    >
                        <span>{linkText}</span> <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </>
    );
};
