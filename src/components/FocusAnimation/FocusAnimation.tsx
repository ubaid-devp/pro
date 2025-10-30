import React from 'react';
import styled, { keyframes, css } from 'styled-components';

const grayscaleOut = keyframes`
  from {
    filter: grayscale(0) brightness(1);
  }
  to {
    filter: grayscale(1) brightness(0.7);
  }
`;

const grayscaleIn = keyframes`
  from {
    filter: grayscale(1) brightness(0.7);
  }
  to {
    filter: grayscale(0) brightness(1);
  }
`;

const scaleUp = keyframes`
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.05);
  }
`;

const FocusContainer = styled.div<{ $isFocused: boolean }>`
  position: relative;
  transition: all 0.3s ease;
  
  ${props => props.$isFocused && css`
    animation: ${scaleUp} 0.3s ease forwards;
    z-index: 10;
  `}
`;

const BlurOverlay = styled.div<{ $isFocused: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 5;
  opacity: ${props => props.$isFocused ? 1 : 0};
  visibility: ${props => props.$isFocused ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
  pointer-events: ${props => props.$isFocused ? 'auto' : 'none'};
`;

interface FocusAnimationProps {
  children: React.ReactNode;
  isFocused: boolean;
  onBlur: () => void;
}

export const FocusAnimation: React.FC<FocusAnimationProps> = ({ 
  children, 
  isFocused, 
  onBlur 
}) => {
  return (
    <>
      <BlurOverlay 
        $isFocused={isFocused} 
        onClick={onBlur}
      />
      <FocusContainer $isFocused={isFocused}>
        {children}
      </FocusContainer>
    </>
  );
};