import Svg, { Path } from 'react-native-svg';

const paths = {
  plus: 'M12 4v16M4 12h16',
  down: 'M3.75 7.875 12 16.125 20.25 7.875',
  right: 'm8 3 9 9-9 9',
  left: 'm16 3-9 9 9 9',
  next: 'm10 6 5 6-5 6',
  card: 'M4.5 4.5h15a3.5 3.5 0 0 1 3.5 3.5v8a3.5 3.5 0 0 1-3.5 3.5h-15A3.5 3.5 0 0 1 1 16V8a3.5 3.5 0 0 1 3.5-3.5ZM1 9h22M4.5 15.5h5',
  camera: 'M7 2h10M4.5 5h15A3.5 3.5 0 0 1 23 8.5v9a3.5 3.5 0 0 1-3.5 3.5h-15A3.5 3.5 0 0 1 1 17.5v-9A3.5 3.5 0 0 1 4.5 5ZM17 13a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  cart: 'M1.5 4.5h4L8 16h10.5L22 7H6.5M9.5 19.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm9 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z',
  fuel: 'M3 22h15M5 21V5a2.5 2.5 0 0 1 2.5-2.5h7A2.5 2.5 0 0 1 17 5v16M8 5.5h6v6H8ZM17 13h3v6h2V8.5',
  coffee: 'M3 12a3 3 0 0 1 3-3h8a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4ZM17 9h2a3.5 3.5 0 0 1 0 7h-1M1 22h21M8 3v3m5-3v3',
  home: 'M1 11.5 12 2l11 9.5M5 8.5V22h5v-6h4v6h5V8.5',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 7.5V12l4.5 2.5',
  settings: 'M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM12 1v2.5m0 17V23M1 12h2.5m17 0H23M4.2 4.2 6 6m12 12 1.8 1.8m0-15.6L18 6M6 18l-1.8 1.8',
};

const strokeWidths = { plus: 2, down: 2.64, next: 2.8 };

export default function OverviewIcon({ name, color, size = 24 }) {
  return (
    <Svg accessible={false} width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={paths[name]}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidths[name] ?? 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
