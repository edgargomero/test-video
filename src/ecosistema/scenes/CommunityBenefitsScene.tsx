import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface CommunityBenefitsSceneProps {
	durationInFrames: number;
}

const benefits = [
	{
		icon: '🎯',
		title: 'Advisors',
		description: 'Expertos que guían tu camino',
		color: COLORS.orange,
	},
	{
		icon: '🧭',
		title: 'Mentores',
		description: 'Aprende de quienes ya lo lograron',
		color: COLORS.orangeLight,
	},
	{
		icon: '🛠️',
		title: 'Herramientas',
		description: 'Recursos para escalar',
		color: COLORS.success,
	},
	{
		icon: '🤝',
		title: 'Comunidad',
		description: 'Networking con otros founders',
		color: COLORS.warning,
	},
];

export const CommunityBenefitsScene: React.FC<CommunityBenefitsSceneProps> = ({
	durationInFrames,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Title animation
	const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{/* Background gradient */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					background: `linear-gradient(180deg, ${COLORS.backgroundDark} 0%, #0f0f0f 100%)`,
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
						textAlign: 'center',
					}}
				>
					¿Qué{' '}
					<span style={{ color: COLORS.orange }}>encontrarás</span>?
				</div>

				{/* Benefits grid */}
				<div
					style={{
						display: 'flex',
						flexWrap: 'wrap',
						justifyContent: 'center',
						gap: 40,
						maxWidth: 1400,
					}}
				>
					{benefits.map((benefit, index) => {
						const cardDelay = 20 + index * 15;

						const cardSpring = spring({
							frame: frame - cardDelay,
							fps,
							config: {
								damping: 12,
								stiffness: 150,
								mass: 0.6,
							},
						});

						const cardOpacity = interpolate(
							frame,
							[cardDelay, cardDelay + 15],
							[0, 1],
							{ extrapolateRight: 'clamp' }
						);

						const cardY = interpolate(
							frame,
							[cardDelay, cardDelay + 20],
							[60, 0],
							{ extrapolateRight: 'clamp' }
						);

						const cardRotate = interpolate(
							frame,
							[cardDelay, cardDelay + 20],
							[10, 0],
							{ extrapolateRight: 'clamp' }
						);

						// Hover-like effect based on time
						const hoverOffset = Math.sin((frame + index * 20) * 0.05) * 5;

						return (
							<div
								key={index}
								style={{
									width: 280,
									padding: 32,
									backgroundColor: COLORS.black,
									borderRadius: 20,
									border: `2px solid ${benefit.color}40`,
									opacity: cardOpacity,
									transform: `
                    translateY(${cardY + hoverOffset}px)
                    scale(${cardSpring})
                    rotate(${cardRotate}deg)
                  `,
									boxShadow: `0 20px 40px rgba(0,0,0,0.4), 0 0 30px ${benefit.color}20`,
								}}
							>
								{/* Icon */}
								<div
									style={{
										fontSize: 56,
										marginBottom: 20,
									}}
								>
									{benefit.icon}
								</div>

								{/* Title */}
								<div
									style={{
										fontFamily: FONTS.heading.family,
										fontSize: FONT_SIZES.lg,
										fontWeight: FONTS.heading.weights.semibold,
										color: benefit.color,
										marginBottom: 12,
									}}
								>
									{benefit.title}
								</div>

								{/* Description */}
								<div
									style={{
										fontFamily: FONTS.body.family,
										fontSize: FONT_SIZES.sm,
										fontWeight: FONTS.body.weights.regular,
										color: COLORS.grayMedium,
										lineHeight: 1.5,
									}}
								>
									{benefit.description}
								</div>

								{/* Accent line */}
								<div
									style={{
										width: interpolate(
											frame,
											[cardDelay + 20, cardDelay + 40],
											[0, 60],
											{ extrapolateRight: 'clamp' }
										),
										height: 3,
										backgroundColor: benefit.color,
										marginTop: 20,
										borderRadius: 2,
									}}
								/>
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
