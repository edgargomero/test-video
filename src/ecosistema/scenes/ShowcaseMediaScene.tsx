import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface ShowcaseMediaSceneProps {
	durationInFrames: number;
}

export const ShowcaseMediaScene: React.FC<ShowcaseMediaSceneProps> = ({
	durationInFrames,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Title animation
	const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: 'clamp',
	});

	// Media cards animation
	const card1Spring = spring({
		frame: frame - 20,
		fps,
		config: { damping: 15, stiffness: 100, mass: 0.8 },
	});

	const card2Spring = spring({
		frame: frame - 35,
		fps,
		config: { damping: 15, stiffness: 100, mass: 0.8 },
	});

	const card3Spring = spring({
		frame: frame - 50,
		fps,
		config: { damping: 15, stiffness: 100, mass: 0.8 },
	});

	// Floating animation
	const float1 = Math.sin(frame * 0.05) * 8;
	const float2 = Math.sin(frame * 0.05 + 2) * 8;
	const float3 = Math.sin(frame * 0.05 + 4) * 8;

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{/* Background pattern */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					backgroundImage: `radial-gradient(${COLORS.grayDark}40 1px, transparent 1px)`,
					backgroundSize: '40px 40px',
					opacity: 0.5,
				}}
			/>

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
					Integra{' '}
					<span style={{ color: COLORS.orange }}>Multimedia</span>
				</span>
			</div>

			{/* Media cards */}
			<AbsoluteFill
				style={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					gap: 40,
					paddingTop: 80,
				}}
			>
				{/* Video card */}
				<div
					style={{
						width: 350,
						backgroundColor: COLORS.black,
						borderRadius: 20,
						overflow: 'hidden',
						transform: `scale(${card1Spring}) translateY(${float1}px)`,
						boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
					}}
				>
					{/* Video placeholder */}
					<div
						style={{
							height: 200,
							background: `linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)`,
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							position: 'relative',
						}}
					>
						{/* Play button */}
						<div
							style={{
								width: 70,
								height: 70,
								borderRadius: '50%',
								backgroundColor: COLORS.orange,
								display: 'flex',
								justifyContent: 'center',
								alignItems: 'center',
								boxShadow: '0 10px 30px rgba(255, 102, 0, 0.4)',
							}}
						>
							<div
								style={{
									width: 0,
									height: 0,
									borderLeft: '25px solid white',
									borderTop: '15px solid transparent',
									borderBottom: '15px solid transparent',
									marginLeft: 5,
								}}
							/>
						</div>

						{/* Duration badge */}
						<div
							style={{
								position: 'absolute',
								bottom: 10,
								right: 10,
								padding: '4px 10px',
								backgroundColor: 'rgba(0,0,0,0.7)',
								borderRadius: 4,
								fontFamily: 'monospace',
								fontSize: 14,
								color: COLORS.white,
							}}
						>
							2:30
						</div>
					</div>

					{/* Card content */}
					<div style={{ padding: 20 }}>
						<div
							style={{
								fontFamily: FONTS.heading.family,
								fontSize: FONT_SIZES.md,
								fontWeight: FONTS.heading.weights.semibold,
								color: COLORS.white,
								marginBottom: 8,
							}}
						>
							{'<Video />'}
						</div>
						<div
							style={{
								fontFamily: FONTS.body.family,
								fontSize: FONT_SIZES.sm,
								color: COLORS.grayMedium,
							}}
						>
							Embebe videos MP4
						</div>
					</div>
				</div>

				{/* Image/GIF card */}
				<div
					style={{
						width: 350,
						backgroundColor: COLORS.black,
						borderRadius: 20,
						overflow: 'hidden',
						transform: `scale(${card2Spring}) translateY(${float2}px)`,
						boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
					}}
				>
					{/* Image placeholder with animation */}
					<div
						style={{
							height: 200,
							background: `linear-gradient(${frame * 2}deg, #22C55E 0%, #16A34A 50%, #15803D 100%)`,
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
						}}
					>
						<span style={{ fontSize: 60 }}>🎬</span>
					</div>

					<div style={{ padding: 20 }}>
						<div
							style={{
								fontFamily: FONTS.heading.family,
								fontSize: FONT_SIZES.md,
								fontWeight: FONTS.heading.weights.semibold,
								color: COLORS.white,
								marginBottom: 8,
							}}
						>
							{'<Gif />'}
						</div>
						<div
							style={{
								fontFamily: FONTS.body.family,
								fontSize: FONT_SIZES.sm,
								color: COLORS.grayMedium,
							}}
						>
							GIFs animados nativos
						</div>
					</div>
				</div>

				{/* Audio card */}
				<div
					style={{
						width: 350,
						backgroundColor: COLORS.black,
						borderRadius: 20,
						overflow: 'hidden',
						transform: `scale(${card3Spring}) translateY(${float3}px)`,
						boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
					}}
				>
					{/* Audio visualization */}
					<div
						style={{
							height: 200,
							background: `linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)`,
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							gap: 8,
						}}
					>
						{/* Audio bars */}
						{[...Array(12)].map((_, i) => {
							const barHeight = 20 + Math.sin(frame * 0.15 + i * 0.5) * 40 + 40;
							return (
								<div
									key={i}
									style={{
										width: 12,
										height: barHeight,
										backgroundColor: COLORS.white,
										borderRadius: 6,
										opacity: 0.9,
									}}
								/>
							);
						})}
					</div>

					<div style={{ padding: 20 }}>
						<div
							style={{
								fontFamily: FONTS.heading.family,
								fontSize: FONT_SIZES.md,
								fontWeight: FONTS.heading.weights.semibold,
								color: COLORS.white,
								marginBottom: 8,
							}}
						>
							{'<Audio />'}
						</div>
						<div
							style={{
								fontFamily: FONTS.body.family,
								fontSize: FONT_SIZES.sm,
								color: COLORS.grayMedium,
							}}
						>
							Sincroniza audio perfectamente
						</div>
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
