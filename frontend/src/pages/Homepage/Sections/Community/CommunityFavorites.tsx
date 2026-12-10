import { SectionHeader } from "@/layouts/Section/SectionHeader";
import { Trophy } from "lucide-react";
import { FavoritesCard } from "./components/FavoritesCard";

export const CommunityFavorites = () => {
    return (
        <div className="w-full max-w-300 mx-auto flex flex-col gap-4 my-4">
            <SectionHeader
                title="Community Favorites"
                subtitle="See what the community is loving."
                linkText="View all favorites"
                icon={<Trophy size={16} />}
            />

            <div className="grid grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <FavoritesCard />
                ))}
            </div>
        </div>
    );
};
