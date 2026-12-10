import { Calendar, Image } from "lucide-react";

export const CompetitionCard = ({
    competitionImage,
    categories,
    dateSchedule,
    submissions,
}: {
    competitionImage: string;
    categories: string[];
    dateSchedule: string;
    submissions: number;
}) => {
    return (
        <>
            <div className="flex flex-col w-full h-fit rounded-lg overflow-hidden border border-(--color-line) group hover:shadow-lg transition-all duration-300 hover:border-(--color-violet) hover:-translate-y-0.5">
                {/* image */}
                <img
                    src={competitionImage}
                    alt="Competition"
                    className="w-full h-50 align-middle object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                />

                {/* title */}
                <div className="p-4 flex flex-col gap-2 w-full h-full">
                    {/* categories */}
                    <div className="flex flex-row items-center gap-1 w-full">
                        {categories.map((category, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-1"
                            >
                                <span className="text-[10px] font-bold text-(--color-violet-deep)">
                                    {category}
                                </span>
                                {index < categories.length - 1 && (
                                    <span className="text-[10px] font-bold text-(--color-violet-deep)">
                                        •
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col items-start">
                        <div className="text-lg font-bold text-(--color-ink) font-(family-name:--font-display)">
                            Competition Title
                        </div>

                        {/* description */}
                        <div className="flex flex-row items-center gap-4 w-full">
                            <div className="flex flex-row items-center gap-2 w-fit text-(--color-muted)">
                                <Calendar size={16} />
                                <div className="text-xs">{dateSchedule}</div>
                            </div>
                            <div className="flex flex-row items-center gap-2 w-fit text-(--color-muted)">
                                <Image size={16} />
                                <div className="text-xs">
                                    {submissions} submissions
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
