import plugin from 'tailwindcss/plugin';
import { componentStyles } from './generated';

const handler = ({ addComponents }: { addComponents: (styles: Record<string, unknown>) => void }) => {
  addComponents(componentStyles as Record<string, unknown>);
};

const aoldaUi: any = plugin(handler as any);

export default aoldaUi;
