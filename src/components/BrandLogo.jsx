import React from "react";
import icon from "../assets/logo/icon.jpeg";
import lightWordmark from "../assets/logo/wordmark-light.png";
import darkWordmark from "../assets/logo/wordmark-dark.jpg";

export const BrandLogo = ({ className = "" }) => (
    <img
        src={icon}
        alt="CareerKey"
        className={`object-contain ${className}`}
    />
);

export const BrandWordmark = ({ variant = "light", className = "" }) => {
    const imageClassName = "absolute left-0 top-1/2 h-auto w-full max-w-none -translate-y-1/2";

    return (
        <span className={`relative block shrink-0 overflow-hidden ${className}`}>
            {variant === "adaptive" ? (
                <>
                    <img
                        src={lightWordmark}
                        alt="CareerKey — Blockchain and AI Degree Verification"
                        className={`${imageClassName} dark:hidden`}
                    />
                    <img
                        src={lightWordmark}
                        alt="CareerKey — Blockchain and AI Degree Verification"
                        className={`${imageClassName} hidden brightness-0 invert dark:block`}
                    />
                </>
            ) : (
                <img
                    src={variant === "dark" ? darkWordmark : lightWordmark}
                    alt="CareerKey — Blockchain and AI Degree Verification"
                    className={`${imageClassName} ${variant === "mono" ? "brightness-0 invert" : ""}`}
                />
            )}
        </span>
    );
};
