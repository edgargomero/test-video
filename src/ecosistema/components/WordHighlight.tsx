import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface Word {
	text: string;
	highlight?: boolean;
	highlightColor?: string;
}

interface WordHighlightProps {
	words: Word[];
	startFrame?: number;
	framesPerWord?: number;
	style?: React.CSSProperties;
	className?: string;
	highlightStyle?: 'background' | 'underline' | 'scale' | 'glow';
}

export const WordHighlight: React.FC<WordHighlightProps> = ({
	words,
	startFrame = 0,
	framesPerWord = 15,
	style,
	className,
	highlightStyle = 'background',
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const adjustedFrame = Math.max(0, frame - startFrame);

	return (
		<span className={className} style={style}>
			{words.map((word, index) => {
				const wordStartFrame = index * framesPerWord;
				const isActive = adjustedFrame >= wordStartFrame;

				const springValue = spring({
					frame: Math.max(0, adjustedFrame - wordStartFrame),
					fps,
					config: {
						damping: 12,
						stiffness: 200,
						mass: 0.5,
					},
				});

				const highlightColor = word.highlightColor || '#FF6600';

				const getHighlightStyles = (): React.CSSProperties => {
					if (!word.highlight || !isActive) return {};

					switch (highlightStyle) {
						case 'background':
							return {
								backgroundColor: highlightColor,
								color: '#FFFFFF',
								padding: '4px 12px',
								borderRadius: 8,
								transform: `scale(${0.8 + springValue * 0.2})`,
							};
						case 'underline':
							return {
								borderBottom: `4px solid ${highlightColor}`,
								paddingBottom: 4,
							};
						case 'scale':
							return {
								transform: `scale(${1 + springValue * 0.2})`,
								color: highlightColor,
							};
						case 'glow':
							return {
								color: highlightColor,
								textShadow: `0 0 ${20 * springValue}px ${highlightColor}`,
							};
						default:
							return {};
					}
				};

				const opacity = interpolate(
					adjustedFrame,
					[wordStartFrame, wordStartFrame + 10],
					[0, 1],
					{ extrapolateRight: 'clamp' }
				);

				return (
					<span
						key={index}
						style={{
							display: 'inline-block',
							marginRight: 12,
							opacity,
							transition: 'all 0.2s ease-out',
							...getHighlightStyles(),
						}}
					>
						{word.text}
					</span>
				);
			})}
		</span>
	);
};
