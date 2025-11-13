// SourBauhausShape.tsx
import React from "react";

export interface SourBauhausShapeProps
  extends React.SVGProps<SVGSVGElement> {
  /** Max width in px (optional, for layout constraints) */
  maxWidth?: number;
}

export const SourBauhausShape: React.FC<SourBauhausShapeProps> = ({
  maxWidth,
  style,
  ...svgProps
}) => {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: maxWidth ?? undefined,
        // keep aspect ratio 380 / 634
        aspectRatio: "380 / 634",
        // make sure it can shrink/grow with parent
        display: "block",
      }}
    >
      <svg
        viewBox="0 0 380 634"
        // SVG fills the container
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          ...style,
        }}
        xmlns="http://www.w3.org/2000/svg"
        {...svgProps}
      >
        <defs>
          <clipPath id="clip0_394_119">
            <rect width="380" height="380.221" fill="white" />
          </clipPath>
        </defs>

        <g clipPath="url(#clip0_394_119)">
          <path
            d="M0 93C0 41.6375 41.6375 0 93 0C144.362 0 186 41.6375 186 93V186H93C41.6375 186 0 144.362 0 93Z"
            fill="#FFD700"
          />
          <path
            d="M0 287.221C0 235.859 41.6375 194.221 93 194.221H186V287.221C186 338.583 144.362 380.221 93 380.221C41.6375 380.221 0 338.583 0 287.221Z"
            fill="#FFD700"
          />
          <rect x="194" width="186" height="380" rx="93" fill="#FFD700" />
        </g>

        <path
          d="M194 388.221H380V448C380 550.725 296.725 634 194 634V634V388.221Z"
          fill="#FFD700"
        />
      </svg>
    </div>
  );
};