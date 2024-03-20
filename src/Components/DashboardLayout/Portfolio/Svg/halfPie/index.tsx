import React, { useEffect } from 'react';
import ProgressBar from 'progressbar.js';

interface PathInfo {
    id: string;
    color: string;
    duration: number;
    value: number; // Changed from percentage to value
}

interface ProgressBarProps {
    paths: PathInfo[];
    totalExperience: number; // Total experience as a prop
}

const ProgressBarComponent: React.FC<ProgressBarProps> = ({ paths, totalExperience }) => {
    useEffect(() => {
        let startPoint = 0; // Initialize the starting point for the first path

        paths.forEach(({ id, duration, value }) => {
            const svgPath = document.getElementById(id);
            if (svgPath) {
                const path = new ProgressBar.Path(svgPath, {
                    easing: 'easeInOut',
                    duration: duration,
                });

                const startProgress = startPoint / totalExperience; // Calculate start progress based on total experience
                const endProgress = (startPoint + value) / totalExperience; // Calculate end progress based on total experience
                startPoint += value; // Update the starting point for the next path

                path.set(startProgress); // Set start progress
                path.animate(endProgress); // Animate to end progress
            }
        });
    }, [paths, totalExperience]);

    return (
        <div id="points-progress" className="semicircle text-center">
            <svg width="423" height="212" viewBox="-5 -5 110 63" xmlns="http://www.w3.org/2000/svg">
                <path id="placeholder" d="M 50,50 m -47,0 a 47,47 0 1 1 94,0" stroke="#eeeeee" strokeWidth="10" strokeLinecap="round" fillOpacity="0"></path>
                {paths.map(({ id, color, value }) => (
                    <g key={id}>
                        <path id={id} d="M 50,50 m -47,0 a 47,47 0 1 1 94,0" stroke={color} strokeLinecap="round" strokeWidth="10" fillOpacity="0"></path>
                        <text x="50" y="70" textAnchor="middle" fill={color}>{value}</text> {/* Display value instead of percentage */}
                    </g>
                ))}
            </svg>
        </div>
    );
};

export default ProgressBarComponent;
