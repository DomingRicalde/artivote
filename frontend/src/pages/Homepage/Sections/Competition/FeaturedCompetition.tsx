import { Link } from "react-router";
import { ButtonPrimary } from "../../../../components/ButtonPrimary";
import { ArrowRight, Calendar, Trophy, Users } from "lucide-react";

export const FeaturedCompetition = () => {
    return (
        <div className="relative flex flex-row items-center container mx-auto rounded-lg overflow-hidden bg-(--color-violet)/25 my-4 max-w-300">
            {/* left */}
            <div className="flex flex-col gap-4 p-6">
                {/* title */}
                <div className="flex flex-row items-center gap-2">
                    <Trophy size={16} className="text-(--color-violet-deep)" />
                    <div className="text-xs uppercase font-bold text-(--color-violet-deep)">
                        Featured Competition
                    </div>
                </div>

                <div className="flex flex-col gap-2 w-full">
                    {/* title */}
                    <div className="text-4xl font-bold font-(family-name:--font-display) text-(--color-ink)">
                        Create Our Next Streetwear Collection
                    </div>

                    {/* details */}
                    <div className="flex flex-row items-center gap-4">
                        {/* date */}
                        <div className="inline-flex flex-row items-center gap-2">
                            <Calendar
                                size={16}
                                className="text-(--color-violet-deep)"
                            />
                            <span className="text-xs text-(--color-ink)">
                                Ends December 31, 2026
                            </span>
                        </div>

                        {/* prize pool */}
                        <div className="inline-flex flex-row items-center gap-2">
                            <Trophy
                                size={16}
                                className="text-(--color-violet-deep)"
                            />
                            <span className="text-xs text-(--color-ink)">
                                $2,500 prize pool
                            </span>
                        </div>

                        {/* artist */}
                        <div className="inline-flex flex-row items-center gap-2">
                            <Users
                                size={16}
                                className="text-(--color-violet-deep)"
                            />
                            <span className="text-xs text-(--color-ink)">
                                186 artists
                            </span>
                        </div>

                        {/* view button */}
                    </div>
                </div>

                <Link to="competitions/1">
                    <ButtonPrimary
                        label="View Competition"
                        iconPosition="right"
                        icon={<ArrowRight size={16} />}
                    />
                </Link>
            </div>

            {/* right */}
            <div className="absolute right-0 h-full w-1/3 bg-(--color-violet)"></div>
        </div>
    );
};
