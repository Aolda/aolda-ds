import { badgeComponents } from './badge';
import { breadcrumbComponents } from './breadcrumb';
import { buttonComponents } from './button';
import { checkboxComponents } from './checkbox';
import { commonComponents } from './common';
import { dropdownComponents } from './dropdown';
import { indicatorComponents } from './indicator';
import { inputComponents } from './input';
import { labelComponents } from './label';
import { modalComponents } from './modal';
import { paginationComponents } from './pagination';
import { progressComponents } from './progress';
import { radioComponents } from './radio';
import { searchComponents } from './search';
import { tabComponents } from './tab';
import { tableComponents } from './table';
import { textareaComponents } from './textarea';
import { toggleComponents } from './toggle';

export const componentStyles = {
  ...badgeComponents,
  ...breadcrumbComponents,
  ...buttonComponents,
  ...checkboxComponents,
  ...commonComponents,
  ...dropdownComponents,
  ...indicatorComponents,
  ...inputComponents,
  ...labelComponents,
  ...modalComponents,
  ...paginationComponents,
  ...progressComponents,
  ...radioComponents,
  ...searchComponents,
  ...tabComponents,
  ...tableComponents,
  ...textareaComponents,
  ...toggleComponents,
} as const;
