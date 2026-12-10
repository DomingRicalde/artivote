
export const Badge = ({ textContent, icon }: { textContent: string; icon?: React.ReactNode }) => {
    return (
        <div className="text-[10px] flex flex-row items-center gap-2 px-1.5 py-0 font-bold bg-(--color-lilac) text-(--color-violet-deep) rounded-lg w-fit">
            {icon}
            {textContent}
        </div>
    );
};
