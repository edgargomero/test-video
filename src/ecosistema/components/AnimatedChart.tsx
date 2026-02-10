import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../constants/colors';

interface BarData {
	label: string;
	value: number;
	color?: string;
}

interface AnimatedBarChartProps {
	data: BarData[];
	width?: number;
	height?: number;
	startFrame?: number;
	barDelay?: number;
}

export const AnimatedBarChart: React.FC<AnimatedBarChartProps> = ({
	data,
	width = 600,
	height = 400,
	startFrame = 0,
	barDelay = 10,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const adjustedFrame = Math.max(0, frame - startFrame);

	const maxValue = Math.max(...data.map((d) => d.value));
	const barWidth = (width - 40) / data.length - 20;

	return (
		<svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
			{data.map((item, index) => {
				const barHeight = (item.value / maxValue) * (height - 80);
				const x = 30 + index * (barWidth + 20);
				const y = height - 40;

				const progress = spring({
					frame: Math.max(0, adjustedFrame - index * barDelay),
					fps,
					config: {
						damping: 15,
						stiffness: 100,
						mass: 0.8,
					},
				});

				const animatedHeight = barHeight * progress;
				const labelOpacity = interpolate(
					adjustedFrame,
					[index * barDelay + 20, index * barDelay + 30],
					[0, 1],
					{ extrapolateRight: 'clamp' }
				);

				return (
					<g key={index}>
						{/* Bar */}
						<rect
							x={x}
							y={y - animatedHeight}
							width={barWidth}
							height={animatedHeight}
							fill={item.color || COLORS.orange}
							rx={8}
						/>
						{/* Value label */}
						<text
							x={x + barWidth / 2}
							y={y - animatedHeight - 10}
							textAnchor="middle"
							fill={COLORS.white}
							fontSize={18}
							fontWeight="bold"
							opacity={labelOpacity}
						>
							{item.value}%
						</text>
						{/* Category label */}
						<text
							x={x + barWidth / 2}
							y={y + 25}
							textAnchor="middle"
							fill={COLORS.grayMedium}
							fontSize={14}
							opacity={labelOpacity}
						>
							{item.label}
						</text>
					</g>
				);
			})}
		</svg>
	);
};

interface PieSlice {
	label: string;
	value: number;
	color: string;
}

interface AnimatedPieChartProps {
	data: PieSlice[];
	size?: number;
	startFrame?: number;
}

export const AnimatedPieChart: React.FC<AnimatedPieChartProps> = ({
	data,
	size = 300,
	startFrame = 0,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const adjustedFrame = Math.max(0, frame - startFrame);

	const total = data.reduce((sum, item) => sum + item.value, 0);
	const radius = size / 2 - 20;
	const center = size / 2;

	// Animate the full pie drawing
	const drawProgress = spring({
		frame: adjustedFrame,
		fps,
		config: {
			damping: 20,
			stiffness: 50,
			mass: 1,
		},
	});

	let currentAngle = -90; // Start from top

	const slices = data.map((item, index) => {
		const sliceAngle = (item.value / total) * 360 * drawProgress;
		const startAngle = currentAngle;
		const endAngle = currentAngle + sliceAngle;
		currentAngle = endAngle;

		// Convert angles to radians for path calculation
		const startRad = (startAngle * Math.PI) / 180;
		const endRad = (endAngle * Math.PI) / 180;

		const x1 = center + radius * Math.cos(startRad);
		const y1 = center + radius * Math.sin(startRad);
		const x2 = center + radius * Math.cos(endRad);
		const y2 = center + radius * Math.sin(endRad);

		const largeArcFlag = sliceAngle > 180 ? 1 : 0;

		const pathD = `
      M ${center} ${center}
      L ${x1} ${y1}
      A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}
      Z
    `;

		return (
			<path
				key={index}
				d={pathD}
				fill={item.color}
				stroke={COLORS.backgroundDark}
				strokeWidth={2}
			/>
		);
	});

	return (
		<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
			{slices}
			{/* Center circle for donut effect */}
			<circle cx={center} cy={center} r={radius * 0.5} fill={COLORS.backgroundDark} />
		</svg>
	);
};
