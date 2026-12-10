import { ButtonSecondary } from "@/components/ButtonSecondary";
import { ButtonPrimary } from "@/components/ButtonPrimary";
import { ArrowRight, Sparkle } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "@/components/Badge";

export const Introduction = () => {
    return (
        <div className="flex flex-col gap-6 w-full h-full container mx-auto mt-8 mb-4 max-w-300">
            <Badge
                textContent="The Creative Community"
                icon={<Sparkle size={12} />}
            />

            {/* grid */}
            <div className="grid grid-cols-2 w-full gap-4">
                {/* left column */}
                <div className="flex flex-col gap-8 items-start w-full">
                    {/* title and description */}
                    <div className="flex flex-col gap-4 items-start w-full">
                        <div className="text-5xl font-black font-(family-name:--font-display) text-(--color-ink)">
                            The next iconic design could be yours.
                        </div>
                        <p className="text-sm text-(--color-muted)">
                            Discover original artwork, vote for your favorites,
                            and help turn creative ideas to products people
                            love.
                        </p>
                        <div className="flex flex-row items-center gap-4 w-full">
                            <Link to="/explore">
                                <ButtonPrimary
                                    label="Explore Designs"
                                    icon={<ArrowRight size={16} />}
                                    iconPosition="right"
                                ></ButtonPrimary>
                            </Link>

                            <Link to="/competitions">
                                <ButtonSecondary
                                    label="Join a Competition"
                                    icon={<ArrowRight size={16} />}
                                    iconPosition="right"
                                ></ButtonSecondary>
                            </Link>
                        </div>
                    </div>

                    {/* user avatars */}
                    <div className="flex flex-row items-center gap-4">
                        <div className="flex flex-row items-center">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <img
                                    src={`https://randomuser.me/api/portraits/men/${index + 1}.jpg`}
                                    alt={`User ${index + 1}`}
                                    key={index}
                                    className="w-6 h-6 rounded-full bg-(--color-violet-deep) border-2 border-white -ml-2 first:ml-0"
                                />
                            ))}
                        </div>

                        <p className="text-xs">
                            Join <b>12k+</b> artists and art lovers
                        </p>
                    </div>
                </div>

                {/* right column (image) */}
                <div className="w-full h-full bg-(--color-violet) rounded-lg shadow-lg"></div>
            </div>
        </div>
    );
};
