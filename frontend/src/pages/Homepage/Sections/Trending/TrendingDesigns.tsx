import { SectionHeader } from "@/layouts/Section/SectionHeader";
import { Flame } from "lucide-react";
import { DesignCard } from "./DesignCard";

export const TrendingDesigns = () => {
    return (
        <div className="w-full max-w-300 container mx-auto flex flex-col gap-4 my-4">
            <SectionHeader
                title="Trending Designs"
                subtitle="Fresh work making waves in the community."
                linkText="Explore all designs"
                icon={<Flame size={16} />}
            />

            <div className="grid grid-cols-4 gap-4">
                {[...Array(4)].map((_, index) => (
                    <DesignCard
                        cardImage={`https://picsum.photos/id/${index}/400`}
                        title={`Card Title ${index + 1}`}
                        artistAvatar={`https://randomuser.me/api/portraits/men/${index}.jpg`}
                        artistName={`Artist Name ${index + 1}`}
                        categories={["Streetwear", "Illustration", "Digital Art"]}
                    />
                ))}
            </div>
        </div>
    );
};
