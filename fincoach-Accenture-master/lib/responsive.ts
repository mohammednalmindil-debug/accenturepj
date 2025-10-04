import { Dimensions } from 'react-native';

/**
 * Responsive utility functions for consistent sizing across devices
 */

export const getResponsiveSize = (width: number) => {
  const isSmallScreen = width < 768;
  const isMediumScreen = width >= 768 && width < 1024;
  const isLargeScreen = width >= 1024;

  return {
    isSmallScreen,
    isMediumScreen,
    isLargeScreen,
    
    // Font sizes
    titleSize: isSmallScreen ? 28 : isMediumScreen ? 36 : 42,
    headingSize: isSmallScreen ? 20 : isMediumScreen ? 24 : 28,
    bodySize: isSmallScreen ? 14 : isMediumScreen ? 16 : 18,
    smallSize: isSmallScreen ? 12 : isMediumScreen ? 13 : 14,
    
    // Icon sizes
    iconSmall: isSmallScreen ? 16 : 20,
    iconMedium: isSmallScreen ? 24 : isMediumScreen ? 28 : 32,
    iconLarge: isSmallScreen ? 48 : isMediumScreen ? 64 : 80,
    
    // Spacing
    paddingSmall: isSmallScreen ? 8 : 12,
    paddingMedium: isSmallScreen ? 16 : isMediumScreen ? 20 : 24,
    paddingLarge: isSmallScreen ? 24 : isMediumScreen ? 32 : 40,
    
    // Layout
    maxWidth: isSmallScreen ? width * 0.95 : isMediumScreen ? 700 : 1200,
    horizontalPadding: isSmallScreen ? 16 : isMediumScreen ? 32 : 60,
    columnCount: isSmallScreen ? 1 : isMediumScreen ? 2 : 3,
    
    // Card dimensions
    cardWidth: isSmallScreen ? '100%' : isMediumScreen ? '48%' : '31%',
  };
};

/**
 * Scale a value based on screen width
 * @param baseSize - The base size for medium screens (768px)
 * @param width - Current screen width
 */
export const scaleSize = (baseSize: number, width: number): number => {
  const baseWidth = 768;
  const scale = width / baseWidth;
  const minScale = 0.7;
  const maxScale = 1.5;
  
  return baseSize * Math.min(Math.max(scale, minScale), maxScale);
};

/**
 * Get padding that adapts to screen size
 */
export const getResponsivePadding = (width: number) => {
  if (width < 768) return 16;
  if (width < 1024) return 24;
  return 32;
};

/**
 * Calculate grid columns based on screen width
 */
export const getGridColumns = (width: number): number => {
  if (width < 600) return 1;
  if (width < 900) return 2;
  if (width < 1200) return 3;
  return 4;
};
