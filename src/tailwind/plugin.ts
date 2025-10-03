import { componentStyles } from './generated';

type TailwindPluginApi = {
  addComponents: (styles: Record<string, unknown>) => void;
};

type TailwindPlugin = ((api: TailwindPluginApi) => void) & {
  handler?: (api: TailwindPluginApi) => void;
  config?: unknown;
};

const handler: (api: TailwindPluginApi) => void = ({ addComponents }) => {
  addComponents(componentStyles as Record<string, unknown>);
};

const aoldaUi: TailwindPlugin = Object.assign(handler, { handler });

aoldaUi.config = undefined;

aoldaUi.handler = handler;

export default aoldaUi;
