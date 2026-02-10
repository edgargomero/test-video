import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { AnimatedBarChart, AnimatedPieChart } from '../components/AnimatedChart';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface ShowcaseChartsSceneProps {
	durationInFrames: number;
}

const barData = [
	{ label: 'Ene', value: 65, color: COLORS.orange },
	{ label: 'Feb', value: 85, color: COLORS.orangeLight },
	{ label: 'Mar', value: 45, color: COLORS.orange },
	{ label: 'Abr', value: 95, color: COLORS.orangeLight },
	{ label: 'May', value: 70, color: COLORS.orange },
];

const pieData = [
	{ label: 'Tech', value: 35, color: COLORS.orange },
	{ label: 'SaaS', value: 25, color: '#22C55E' },
	{ label: 'E-com', value: 20, color: '#6366F1' },
	{ label: 'Otros', value: 20, color: '#F59E0B' },
];

export const ShowcaseChartsScene: React.FC<ShowcaseChartsSceneProps> = ({
	durationInFrames,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Title animation
	const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: 'clamp',
	});

	// Charts container animation
	const containerSpring = spring({
		frame: frame - 10,
		fps,
		config: { damping: 15, stiffness: 80, mass: 1 },
	});

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{/* Title */}
			<div
				style={{
					position: 'absolute',
					top: 50,
					left: 0,
					right: 0,
					textAlign: 'center',
					opacity: titleOpacity,
				}}
			>
				<span
					style={{
						fontFamily: FONTS.heading.family,
						fontSize: FONT_SIZES.xl,
						fontWeight: FONTS.heading.weights.bold,
						color: COLORS.white,
					}}
				>
					Gráficos{' '}
					<span style={{ color: COLORS.orange }}>Animados</span>
				</span>
				<div
					style={{
						fontFamily: FONTS.body.family,
						fontSize: FONT_SIZES.sm,
						color: COLORS.grayMedium,
						marginTop: 10,
					}}
				>
					SVG + interpolate = magia
				</div>
			</div>

			{/* Charts */}
			<AbsoluteFill
				style={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					gap: 100,
					paddingTop: 60,
					transform: `scale(${containerSpring})`,
				}}
			>
				{/* Bar Chart Section */}
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
					}}
				>
					<div
						style={{
							backgroundColor: COLORS.black,
							padding: 40,
							borderRadius: 20,
							boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
						}}
					>
						<AnimatedBarChart
							data={barData}
							width={500}
							height={350}
							startFrame={20}
							barDelay={8}
						/>
					</div>
					<div
						style={{
							marginTop: 20,
							fontFamily: FONTS.heading.family,
							fontSize: FONT_SIZES.md,
							fontWeight: FONTS.heading.weights.semibold,
							color: COLORS.white,
						}}
					>
						Bar Chart
					</div>
				</div>

				{/* Pie Chart Section */}
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
					}}
				>
					<div
						style={{
							backgroundColor: COLORS.black,
							padding: 40,
							borderRadius: 20,
							boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
						}}
					>
						<AnimatedPieChart
							data={pieData}
							size={350}
							startFrame={40}
						/>
					</div>
					<div
						style={{
							marginTop: 20,
							fontFamily: FONTS.heading.family,
							fontSize: FONT_SIZES.md,
							fontWeight: FONTS.heading.weights.semibold,
							color: COLORS.white,
						}}
					>
						Pie Chart
					</div>

					{/* Legend */}
					<div
						style={{
							display: 'flex',
							gap: 20,
							marginTop: 15,
							opacity: interpolate(frame, [80, 100], [0, 1], {
								extrapolateRight: 'clamp',
							}),
						}}
					>
						{pieData.map((item, index) => (
							<div
								key={index}
								style={{
									display: 'flex',
									alignItems: 'center',
									gap: 8,
								}}
							>
								<div
									style={{
										width: 12,
										height: 12,
										borderRadius: 3,
										backgroundColor: item.color,
									}}
								/>
								<span
									style={{
										fontFamily: FONTS.body.family,
										fontSize: 14,
										color: COLORS.grayMedium,
									}}
								>
									{item.label}
								</span>
							</div>
						))}
					</div>
				</div>
			</AbsoluteFill>

			{/* Code snippet at bottom */}
			<div
				style={{
					position: 'absolute',
					bottom: 40,
					left: 0,
					right: 0,
					display: 'flex',
					justifyContent: 'center',
					opacity: interpolate(frame, [100, 120], [0, 1], {
						extrapolateRight: 'clamp',
					}),
				}}
			>
				<div
					style={{
						padding: '12px 30px',
						backgroundColor: COLORS.black,
						borderRadius: 10,
						fontFamily: 'monospace',
						fontSize: 16,
						color: COLORS.grayMedium,
						border: `1px solid ${COLORS.grayDark}`,
					}}
				>
					{'const progress = spring({ frame, fps, config: {...} })'}
				</div>
			</div>
		</AbsoluteFill>
	);
};
