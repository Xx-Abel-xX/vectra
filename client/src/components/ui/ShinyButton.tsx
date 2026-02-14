import React from 'react';
import { cn } from '@/lib/utils';

type ButtonProps = {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
};

const ShinyButton = ({ children, className, onClick }: ButtonProps) => {
    return (
        <button
            className={cn(
                "relative px-6 py-2 font-light text-sm uppercase tracking-widest",
                "bg-cielo-sec border border-cielo-muted/20 text-white",
                "hover:bg-cielo-sec/70 hover:border-cielo-muted/40 active:scale-[0.97]",
                "transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)]",
                className
            )}
            onClick={onClick}
        >
            {children}
        </button>
    );
};

export default ShinyButton;
