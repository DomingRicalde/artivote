import { CommunityFavorites } from "./Sections/Community/CommunityFavorites";
import { ActiveCompetitions } from "./Sections/Competition/ActiveCompetitions";
import { FeaturedCompetition } from "./Sections/Competition/FeaturedCompetition";
import { Introduction } from "./Sections/Introduction";
import { TrendingDesigns } from "./Sections/Trending/TrendingDesigns";

export const Home = () => {
    return (
        <div className="flex flex-col gap-4 w-full h-full">
            <Introduction />
			<FeaturedCompetition />
            <TrendingDesigns />
            <ActiveCompetitions />
            <CommunityFavorites />
        </div>
    );
};
