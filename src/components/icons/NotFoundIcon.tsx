import Svg, { Path, Circle } from "react-native-svg";

type Props = {
  size?: number;
  color?: string;
};

export default function NotFoundIcon({ size = 150, color = "#ababae" }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <Path
        d="M28 17 H70 L91 38 V93 Q91 101 83 101 H28 Q20 101 20 93 V25 Q20 17 28 17Z"
        stroke={color}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />

      <Path
        d="M70 17 V38 H91"
        stroke={color}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />

      <Path
        d="M39 55 H48 M63 55 H72"
        stroke="#d3cfcf"
        strokeWidth={4}
        strokeLinecap="round"
      />

      <Path
        d="M42 79 Q55 65 69 79"
        stroke="#e6d5d5"
        strokeWidth={3.5}
        strokeLinecap="round"
      />

      <Circle
        cx={91}
        cy={91}
        r={18}
        fill="#09090D"
        stroke={color}
        strokeWidth={3}
      />

      <Path
        d="M91 81 V92 M91 99 V100"
        stroke="#FFFFFF"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}
