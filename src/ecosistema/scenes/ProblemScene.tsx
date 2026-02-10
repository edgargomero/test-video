import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface ProblemSceneProps {
	durationInFrames: number;
}

const problems = [
	{ icon: '😰', text: 'No sabes por dónde empezar', delay: 0 },
	{ icon: '🤷', text: 'Falta de conexiones', delay: 20 },
	{ icon: '💸', text: 'Recursos limitados', delay: 40 },
	{ icon: '🔄', text: 'Reinventas la rueda', delay: 60 },
];

export const ProblemScene: React.FC<ProblemSceneProps> = ({ durationInFrames }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Title animation
	const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: 'clamp',
	});

	const titleY = interpolate(frame, [0, 20], [-30, 0], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				backgroundColor: COLORS.backgroundDark,
			}}
		>
			{/* Gradient overlay */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					background: `radial-gradient(ellipse at center, ${COLORS.backgroundDark} 0%, #0a0a0a 100%)`,
				}}
			/>

			<AbsoluteFill
				style={{
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center',
					padding: 80,
				}}
			>
				{/* Title */}
				<div
					style={{
						fontFamily: FONTS.heading.family,
						fontSize: FONT_SIZES['2xl'],
						fontWeight: FONTS.heading.weights.bold,
						color: COLORS.white,
						marginBottom: 60,
						opacity: titleOpacity,
						transform: `translateY(${titleY}px)`,
					}}
				>
					Los{' '}
					<span style={{ color: COLORS.orange }}>problemas</span> de siempre:
				</div>

				{/* Problems list */}
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 30,
						alignItems: 'flex-start',
					}}
				>
					{problems.map((problem, index) => {
						const itemSpring = spring({
							frame: frame - 20 - problem.delay,
							fps,
							config: {
								damping: 15,
								stiffness: 150,
								mass: 0.5,
							},
						});

						const itemOpacity = interpolate(
							frame,
							[20 + problem.delay, 35 + problem.delay],
							[0, 1],
							{ extrapolateRight: 'clamp' }
						);

						const xOffset = interpolate(
							frame,
							[20 + problem.delay, 40 + problem.delay],
							[-100, 0],
							{ extrapolateRight: 'clamp' }
						);

						return (
							<div
								key={index}
								style={{
									display: 'flex',
									alignItems: 'center',
									gap: 24,
									opacity: itemOpacity,
									transform: `translateX(${xOffset}px) scale(${itemSpring})`,
								}}
							>
								<span style={{ fontSize: 48 }}>{problem.icon}</span>
								<span
									style={{
										fontFamily: FONTS.body.family,
										fontSize: FONT_SIZES.lg,
										fontWeight: FONTS.body.weights.medium,
										color: COLORS.white,
									}}
								>
									{problem.text}
								</span>
							</div>
						);
					})}
				</div>

				{/* Highlight effect on hover over problem */}
				<div
					style={{
						position: 'absolute',
						width: 300,
						height: 300,
						background: `radial-gradient(circle, ${COLORS.orange}20 0%, transparent 70%)`,
						left: '20%',
						top: '40%',
						opacity: interpolate(frame, [60, 90], [0, 0.5], {
							extrapolateRight: 'clamp',
						}),
						filter: 'blur(40px)',
					}}
				/>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
