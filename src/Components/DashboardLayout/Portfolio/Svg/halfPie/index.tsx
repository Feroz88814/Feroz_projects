import React, { useEffect, useRef } from 'react';
import styles from "./halfPie.module.scss"
import { useWindowSize } from '../../../../Common/Methods';

interface PathInfo {
    id?: string;
    color: string;
    duration?: number;
    value: number; // Changed from percentage to value
}

interface ProgressBarProps {
    paths: PathInfo[];
    totalExperience: number; // Total experience as a prop
}

const ProgressBarComponent: React.FC<ProgressBarProps> = ({ paths, totalExperience }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { width } = useWindowSize();

    const desktopWidthThreshold = 768;
    const isDesktop = width >= desktopWidthThreshold;

    useEffect(() => {
        if (canvasRef.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                const scaleFactor = window.devicePixelRatio; // Get the device pixel ratio
                const width = canvas.clientWidth * scaleFactor;
                const height = canvas.clientHeight * scaleFactor;
                canvas.width = width;
                canvas.height = height;

                const centerX = width / 2;
                const centerY = height / 1.1;

                const radius =  isDesktop ? 175 * scaleFactor : 133 * scaleFactor ; // Adjust this value as needed for the size of the semi-circle

                let startPoint = -Math.PI / 1; // Start at 12 o'clock position
                const totalValue = paths.reduce((acc, path) => acc + path.value, 0);

                paths.forEach(({ color, value }) => {
                    const endAngle = startPoint + (value / totalValue) * Math.PI; // Calculate end angle based on total experience

                    ctx.strokeStyle = color;
                    ctx.lineWidth = isDesktop ? 33 * scaleFactor : 23 * scaleFactor;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.arc(centerX, centerY, radius, startPoint, endAngle);
                    ctx.stroke();

                    startPoint = endAngle; // Update the starting point for the next path

                    ctx.fillStyle = color;
                    ctx.font = `${16 * scaleFactor}px Arial`;
                    ctx.fillText(value.toString(), centerX + Math.cos(endAngle) * radius - 10 * scaleFactor, centerY + Math.sin(endAngle) * radius + 5 * scaleFactor); // Display value on the arc
                });
            }
        }
    }, [isDesktop, paths, totalExperience]);

    return (
        <div id="points-progress" className="text-center py-md-5 mb-4 mb-md-2 position-relative">
            <canvas className={styles['act-piesemi']} ref={canvasRef} style={{ width: '480px', height: '220px',  display: 'block', margin: 'auto', }}>
            </canvas>
            <div className={`${styles['act-piedisplay-txt']} fw-semibold`}>
                <span className={`${styles['act-piedisplay-txt__number']} txt-blue-40`}>{totalExperience}yrs</span>
                <p className='fs-18 txt-gray-40'>CFO</p>
            </div>
        </div>
    );
};

export default ProgressBarComponent;
