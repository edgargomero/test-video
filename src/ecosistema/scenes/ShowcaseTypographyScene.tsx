import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { TikTokCaptions, createCaptionWords } from '../components/TikTokCaptions';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface ShowcaseTypographySceneProps {
	durationInFrames: number;
}

export const ShowcaseTypographyScene: React.FC<ShowcaseTypographySceneProps> = ({
	durationInFrames,
}) => {
	const frame = useCurrentFrame();

	// Title animation
	const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: 'clamp',
	});

	// Caption words
	const captionText = "Esto es Ecosistema Startup donde los emprendedores crecen juntos";
	const captionWords = createCaptionWords(captionText, 20, 8);

	// Background pulse effect
	const bgPulse = interpolate(
		Math.sin(frame * 0.05),
		[-1, 1],
		[0.95, 1.05]
	);

	return (
		<AbsoluteFill style={{ backgroundColor: COLORS.backgroundDark }}>
			{/* Animated background gradient */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					background: `radial-gradient(ellipse at 50% 50%, #1a1a2e 0%, ${COLORS.backgroundDark} 70%)`,
					transform: `scale(${bgPulse})`,
				}}
			/>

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
					Tipografía{' '}
					<span style={{ color: COLORS.orange }}>TikTok Style</span>
				</span>
			</div>

			{/* Phone mockup */}
			<AbsoluteFill
				style={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
				}}
			>
				<div
					style={{
						width: 380,
						height: 750,
						backgroundColor: '#000',
						borderRadius: 50,
						padding: 15,
						boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
						border: `3px solid ${COLORS.grayDark}`,
					}}
				>
					{/* Phone screen */}
					<div
						style={{
							width: '100%',
							height: '100%',
							backgroundColor: COLORS.backgroundDark,
							borderRadius: 38,
							overflow: 'hidden',
							display: 'flex',
							flexDirection: 'column',
							justifyContent: 'flex-end',
							padding: 20,
							position: 'relative',
						}}
					>
						{/* Background content simulation */}
						<div
							style={{
								position: 'absolute',
								top: 0,
								left: 0,
								right: 0,
								bottom: 0,
								background: `linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 100%)`,
							}}
						/>

						{/* User info */}
						<div
							style={{
								position: 'absolute',
								bottom: 180,
								left: 20,
								display: 'flex',
								alignItems: 'center',
								gap: 12,
							}}
						>
							<div
								style={{
									width: 45,
									height: 45,
									borderRadius: '50%',
									backgroundColor: COLORS.orange,
									display: 'flex',
									justifyContent: 'center',
									alignItems: 'center',
								}}
							>
								<span style={{ color: COLORS.white, fontWeight: 'bold' }}>ES</span>
							</div>
							<div>
								<div
									style={{
										fontFamily: FONTS.heading.family,
										fontSize: 16,
										fontWeight: FONTS.heading.weights.semibold,
										color: COLORS.white,
									}}
								>
									@ecosistemastartup
								</div>
							</div>
						</div>

						{/* TikTok-style captions */}
						<div
							style={{
								marginBottom: 30,
								display: 'flex',
								justifyContent: 'center',
							}}
						>
							<TikTokCaptions
								words={captionWords}
								activeColor={COLORS.orange}
								inactiveColor={COLORS.white}
								style={{
									maxWidth: '100%',
									padding: '15px 20px',
									fontSize: 24,
								}}
							/>
						</div>
					</div>
				</div>

				{/* Feature callouts */}
				<div
					style={{
						position: 'absolute',
						right: 300,
						display: 'flex',
						flexDirection: 'column',
						gap: 30,
					}}
				>
					{[
						{ label: 'Word-by-word', delay: 30 },
						{ label: 'Spring animations', delay: 45 },
						{ label: 'Sync con audio', delay: 60 },
					].map((feature, index) => {
						const featureOpacity = interpolate(
							frame,
							[feature.delay, feature.delay + 15],
							[0, 1],
							{ extrapolateRight: 'clamp' }
						);
						const featureX = interpolate(
							frame,
							[feature.delay, feature.delay + 15],
							[50, 0],
							{ extrapolateRight: 'clamp' }
						);

						return (
							<div
								key={index}
								style={{
									display: 'flex',
									alignItems: 'center',
									gap: 15,
									opacity: featureOpacity,
									transform: `translateX(${featureX}px)`,
								}}
							>
								<div
									style={{
										width: 10,
										height: 10,
										borderRadius: '50%',
										backgroundColor: COLORS.orange,
									}}
								/>
								<span
									style={{
										fontFamily: FONTS.body.family,
										fontSize: FONT_SIZES.sm,
										color: COLORS.white,
									}}
								>
									{feature.label}
								</span>
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
