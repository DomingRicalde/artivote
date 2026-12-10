import React from "react";

export const ButtonSecondary = ({ label, icon, iconPosition }: { label: string; icon: React.ReactNode; iconPosition: "left" | "right" }) => {
    return (
        <button className="btn-secondary cursor-pointer">
            {iconPosition === "left" && icon}
            {label}
            {iconPosition === "right" && icon}
        </button>
    );
};
