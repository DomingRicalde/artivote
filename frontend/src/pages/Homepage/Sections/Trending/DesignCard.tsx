import { Badge } from "@/components/Badge";
import React from "react";

export const DesignCard = ({
    cardImage,
    title,
    artistAvatar,
    artistName,
    categories,
}: {
    cardImage: string;
    title: string;
    artistAvatar: string;
    artistName: string;
    categories: string[];
}) => {
    return (
        <>
            <div className="flex flex-col rounded-lg overflow-hidden border border-(--color-line) hover:border-(--color-violet-deep) transition-all group hover:shadow-lg hover:-translate-y-0.5 duration-300">
                {/* image */}
                <img src={cardImage} alt="" className="group-hover:scale-105 transition-transform duration-300 ease-in-out" />

                <div className="flex flex-col gap-2 w-full p-4">
                    {/* title , artist */}
                    <div className="flex flex-col gap-1 w-full">
                        <div className="text-lg font-bold text-(--color-ink) font-(family-name:--font-display)">
                            {title}
                        </div>

                        {/* artist */}
                        <div className="flex flex-row items-center gap-2">
                            <img
                                src={artistAvatar}
                                alt=""
                                className="w-4 h-4 rounded-full transition-transform duration-200 group-hover:scale-105"
                            />
                            <div className="text-xs text-gray-500">
                                {artistName}
                            </div>
                        </div>
                    </div>

                    <div className="border-b border-b-gray-300 w-full"></div>

                    {/* details / categories */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category, index) => (
                            <Badge key={index} textContent={category} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};
