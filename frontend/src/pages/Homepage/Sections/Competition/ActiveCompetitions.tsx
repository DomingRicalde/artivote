import { SectionHeader } from "@/layouts/Section/SectionHeader";
import { CompetitionCard } from "./CompetitionCard";

export const ActiveCompetitions = () => {
    return (
        <div className="w-full max-w-300 mx-auto flex flex-col gap-4 my-4">
            <SectionHeader
                title="Active Competitions"
                subtitle="Find your next creative challenge."
                linkText="Explore all competitions"
            />

            <div className="grid grid-cols-3 gap-4 w-full">
                {Array.from({ length: 3 }).map((_, index) => (
                    <CompetitionCard
                        competitionImage="https://picsum.photos/id/1003/400"
                        categories={["Category 1", "Category 2"]}
                        dateSchedule="2023-10-01"
                        submissions={100}
                    />
                ))}
            </div>
        </div>
    );
};
