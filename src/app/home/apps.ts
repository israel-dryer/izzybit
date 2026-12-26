export interface LauncherApp {
  id: string;
  name: string;
  description: string;
  /** Square image, 512px, in assets/launcher-icons. */
  icon: string;
  /** Background behind the icon on tablet and desktop cards. */
  color: string;
  url: string;
}

/** Apps in the order they appear in the launcher. */
export const APPS: LauncherApp[] = [
  {
    id: 'catan-dice',
    name: 'Catan Dice',
    description: 'Dice roller and stats tracker for Catan',
    icon: 'assets/launcher-icons/catan-dice.png',
    color: '#782B2F',
    url: 'https://catan.izzybit.com'
  },
  {
    id: 'greed',
    name: 'Greed',
    description: 'Score tracker for the Greed dice game',
    icon: 'assets/launcher-icons/greed.png',
    color: '#1A5F2A',
    url: 'https://greed.izzybit.com'
  },
  {
    id: 'flip-seven',
    name: 'Flip 7',
    description: 'Score tracker for the Flip 7 card game',
    icon: 'assets/launcher-icons/flip-seven.png',
    color: '#1F5FBF',
    url: 'https://flipseven.izzybit.com'
  },
  {
    id: 'steps',
    name: 'Steps',
    description: 'Log your daily steps and see your trends',
    icon: 'assets/launcher-icons/steps.png',
    color: '#1A1A2E',
    url: 'https://steps.izzybit.com'
  }
];
