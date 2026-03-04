import type { SVGAttributes } from 'vue';

export type IconType = 'primary' | 'secondary' | 'default';
export type IconSize = 'small' | 'medium' | 'large';

export interface IconStyleConfig {
    color: SVGAttributes['fill'];
    hoverColor: string;
    dimensions: Record<
        IconSize,
        {
            width: SVGAttributes['width'];
            height: SVGAttributes['height'];
        }
    >;
}

export const iconConfigs: Record<IconType, IconStyleConfig> = {
    default: {
        color: 'currentColor',
        hoverColor: 'currentColor',
        dimensions: {
            large: { width: 50, height: 50 },
            medium: { width: 24, height: 24 },
            small: { width: 20, height: 20 }
        }
    },
    primary: {
        color: 'currentColor',
        hoverColor: 'var(--iconPrimaryHoverColor)',
        dimensions: {
            large: { width: 24, height: 24 },
            medium: { width: 24, height: 24 },
            small: { width: 20, height: 20 }
        }
    },
    secondary: {
        color: 'currentColor',
        hoverColor: 'var(--iconSecondaryHoverColor)',
        dimensions: {
            large: { width: 20, height: 20 },
            medium: { width: 20, height: 20 },
            small: { width: 20, height: 20 }
        }
    }
};
