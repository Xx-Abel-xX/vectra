interface VectraLogoProps {
    className?: string;
    size?: number;
}

export function VectraLogo({ className = "", size = 40 }: VectraLogoProps) {
    return (
        <svg
            viewBox="0 0 100 100"
            width={size}
            height={size}
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* White square background */}
            <rect x="0" y="0" width="100" height="100" fill="white" />
            {/* V letter — bottom-right, clean geometric font */}
            <text
                x="68"
                y="90"
                fontFamily="'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
                fontWeight="700"
                fontSize="42"
                fill="#1a1a1a"
                textAnchor="middle"
                dominantBaseline="auto"
                letterSpacing="-1"
            >
                V
            </text>
        </svg>
    );
}
