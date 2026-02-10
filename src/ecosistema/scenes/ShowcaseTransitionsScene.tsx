import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface ShowcaseTransitionsSceneProps {
	durationInFrames: number;
}

const transitions = [
	{ name: 'Fade', color: '#FF6600' },
	{ name: 'Slide', color: '#22C55E' },
	{ name: 'Wipe', color: '#6366F1' },
	{ name: 'Flip', color: '#F59E0B' },
];

export const ShowcaseTransitionsScene: React.FC<ShowcaseTransitionsSceneProps> = ({
	durationInFrames,
}) => {
	const frame = useCurrentFrame();

	// Current transition index based on frame
	const transitionDuration = 30;
	const currentIndex = Math.min(
		Math.floor(frame / transitionDuration),
		transitions.length - 1
	);
	const localFrame = frame % transitionDuration;

	// Title animation
	const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{/* Title */}
			<div
				style={{
					position: 'absolute',
					top: 60,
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
					Transiciones{' '}
					<span style={{ color: COLORS.orange }}>Dinámicas</span>
				</span>
			</div>

			{/* Demo area */}
			<AbsoluteFill
				style={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					paddingTop: 100,
				}}
			>
				<div
					style={{
						width: 800,
						height: 500,
						backgroundColor: COLORS.black,
						borderRadius: 20,
						overflow: 'hidden',
						position: 'relative',
						border: `3px solid ${COLORS.grayDark}`,
					}}
				>
					{/* Transition demos */}
					{transitions.map((transition, index) => {
						const isActive = index === currentIndex;
						const isPast = index < currentIndex;

						if (!isActive && !isPast) return null;

						// Different transition effects
						let transformStyle: React.CSSProperties = {};

						if (isActive) {
							switch (transition.name) {
								case 'Fade':
									transformStyle = {
										opacity: interpolate(localFrame, [0, 15], [0, 1], {
											extrapolateRight: 'clamp',
										}),
									};
									break;
								case 'Slide':
									transformStyle = {
										transform: `translateX(${interpolate(
											localFrame,
											[0, 15],
											[100, 0],
											{ extrapolateRight: 'clamp' }
										)}%)`,
									};
									break;
								case 'Wipe':
									transformStyle = {
										clipPath: `inset(0 ${interpolate(
											localFrame,
											[0, 15],
											[100, 0],
											{ extrapolateRight: 'clamp' }
										)}% 0 0)`,
									};
									break;
								case 'Flip':
									transformStyle = {
										transform: `perspective(1000px) rotateY(${interpolate(
											localFrame,
											[0, 15],
											[90, 0],
											{ extrapolateRight: 'clamp' }
										)}deg)`,
									};
									break;
							}
						}

						return (
							<div
								key={index}
								style={{
									position: 'absolute',
									top: 0,
									left: 0,
									right: 0,
									bottom: 0,
									backgroundColor: transition.color,
									display: 'flex',
									flexDirection: 'column',
									justifyContent: 'center',
									alignItems: 'center',
									...transformStyle,
								}}
							>
								<span
									style={{
										fontFamily: FONTS.heading.family,
										fontSize: FONT_SIZES['2xl'],
										fontWeight: FONTS.heading.weights.bold,
										color: COLORS.white,
										textShadow: '0 4px 20px rgba(0,0,0,0.3)',
									}}
								>
									{transition.name}
								</span>

								{/* Code snippet */}
								<div
									style={{
										marginTop: 30,
										padding: '15px 30px',
										backgroundColor: 'rgba(0,0,0,0.3)',
										borderRadius: 10,
										fontFamily: 'monospace',
										fontSize: 18,
										color: COLORS.white,
									}}
								>
									{`interpolate(frame, [0, 30], ...)`}
								</div>
							</div>
						);
					})}
				</div>
			</AbsoluteFill>

			{/* Progress indicators */}
			<div
				style={{
					position: 'absolute',
					bottom: 60,
					left: 0,
					right: 0,
					display: 'flex',
					justifyContent: 'center',
					gap: 15,
				}}
			>
				{transitions.map((transition, index) => {
					const isActive = index === currentIndex;
					const isPast = index < currentIndex;

					return (
						<div
							key={index}
							style={{
								width: isActive ? 40 : 12,
								height: 12,
								borderRadius: 6,
								backgroundColor: isPast || isActive ? transition.color : COLORS.grayDark,
								transition: 'all 0.3s ease',
								boxShadow: isActive ? `0 0 15px ${transition.color}` : 'none',
							}}
						/>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
