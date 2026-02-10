import React from 'react';
import { useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../constants/colors';
import { FONTS, FONT_SIZES } from '../constants/fonts';

interface CaptionWord {
	text: string;
	startFrame: number;
	endFrame: number;
}

interface TikTokCaptionsProps {
	words: CaptionWord[];
	style?: React.CSSProperties;
	activeColor?: string;
	inactiveColor?: string;
	backgroundColor?: string;
}

export const TikTokCaptions: React.FC<TikTokCaptionsProps> = ({
	words,
	style,
	activeColor = COLORS.orange,
	inactiveColor = COLORS.white,
	backgroundColor = 'rgba(0, 0, 0, 0.7)',
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Find current active word index
	const activeIndex = words.findIndex(
		(word) => frame >= word.startFrame && frame < word.endFrame
	);

	// Show a window of words around the active one
	const windowSize = 5;
	const startIndex = Math.max(0, activeIndex - Math.floor(windowSize / 2));
	const visibleWords = words.slice(startIndex, startIndex + windowSize);

	return (
		<div
			style={{
				display: 'flex',
				flexWrap: 'wrap',
				justifyContent: 'center',
				alignItems: 'center',
				gap: 12,
				padding: '20px 40px',
				backgroundColor,
				borderRadius: 16,
				maxWidth: 900,
				...style,
			}}
		>
			{visibleWords.map((word, index) => {
				const globalIndex = startIndex + index;
				const isActive = globalIndex === activeIndex;
				const isPast = globalIndex < activeIndex;

				const wordSpring = spring({
					frame: Math.max(0, frame - word.startFrame),
					fps,
					config: {
						damping: 12,
						stiffness: 300,
						mass: 0.3,
					},
				});

				const scale = isActive ? 1 + wordSpring * 0.15 : 1;
				const opacity = isPast ? 0.5 : 1;

				return (
					<span
						key={globalIndex}
						style={{
							fontFamily: FONTS.heading.family,
							fontSize: FONT_SIZES.xl,
							fontWeight: isActive
								? FONTS.heading.weights.bold
								: FONTS.heading.weights.medium,
							color: isActive ? activeColor : inactiveColor,
							transform: `scale(${scale})`,
							opacity,
							transition: 'color 0.1s ease',
							textShadow: isActive
								? `0 0 20px ${activeColor}, 0 2px 4px rgba(0,0,0,0.5)`
								: '0 2px 4px rgba(0,0,0,0.5)',
						}}
					>
						{word.text}
					</span>
				);
			})}
		</div>
	);
};

// Helper function to create caption words from text with timing
export const createCaptionWords = (
	text: string,
	startFrame: number,
	framesPerWord: number
): CaptionWord[] => {
	const words = text.split(' ');
	return words.map((word, index) => ({
		text: word,
		startFrame: startFrame + index * framesPerWord,
		endFrame: startFrame + (index + 1) * framesPerWord,
	}));
};
