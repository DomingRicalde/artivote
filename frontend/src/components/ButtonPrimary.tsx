import React from "react";

export const ButtonPrimary = ({ label, icon, iconPosition }: { label: string; icon?: React.ReactNode; iconPosition?: "left" | "right" }) => {
    return (
        <button className="btn-primary cursor-pointer w-fit text-xs">
            {iconPosition === "left" && icon}
            {label}
            {iconPosition === "right" && icon}
        </button>
    );
};
