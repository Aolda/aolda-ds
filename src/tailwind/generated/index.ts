import { breadcrumbComponents } from './breadcrumb';
import { buttonComponents } from './button';
import { checkboxComponents } from './checkbox';
import { commonComponents } from './common';
import { indicatorComponents } from './indicator';
import { inputComponents } from './input';
import { labelComponents } from './label';
import { paginationComponents } from './pagination';
import { radioComponents } from './radio';
import { searchComponents } from './search';
import { tabComponents } from './tab';
import { toggleComponents } from './toggle';

export const componentStyles = {
  ...breadcrumbComponents,
  ...buttonComponents,
  ...checkboxComponents,
  ...commonComponents,
  ...indicatorComponents,
  ...inputComponents,
  ...labelComponents,
  ...paginationComponents,
  ...radioComponents,
  ...searchComponents,
  ...tabComponents,
  ...toggleComponents,
} as const;
