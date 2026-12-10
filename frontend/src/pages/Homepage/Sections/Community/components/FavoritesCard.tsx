import { Badge } from "@/components/Badge";
import { ThumbsUp } from "lucide-react";

export const FavoritesCard = () => {
    return (
        <div className="flex flex-col rounded-lg overflow-hidden border border-(--color-line) hover:border-(--color-violet-deep) transition-all group hover:shadow-lg hover:-translate-y-0.5 duration-300">
            {/* image */}
            <img
                src="https://picsum.photos/id/123/400"
                alt=""
                className="group-hover:scale-105 transition-transform duration-300 ease-in-out"
            />

            <div className="flex flex-col gap-2 w-full p-4">
                {/* title , artist */}
                <div className="flex flex-col gap-1 w-full">
                    {/* title */}
                    <div className="text-lg font-bold text-(--color-ink) font-(family-name:--font-display)">
                        Card Title
                    </div>

                    {/* artist */}
                    <div className="flex flex-row items-center gap-2">
                        <img
                            src="https://picsum.photos/id/456/400"
                            alt=""
                            className="w-4 h-4 rounded-full transition-transform duration-200 group-hover:scale-105"
                        />
                        <div className="text-xs text-gray-500">Artist Name</div>
                    </div>
                </div>

                <div className="border-b border-b-gray-300 w-full"></div>

                {/* details / categories */}
                <div className="flex flex-row items-center justify-between w-full gap-2">
                    <Badge textContent="Category" />

                    {/* like counts */}
                    <div className="flex flex-row items-center gap-1">
                        <ThumbsUp size={16} />
                        <div className="text-xs text-(--color-muted)">123</div>
                    </div>
                </div>
            </div>
        </div>
    );
};
