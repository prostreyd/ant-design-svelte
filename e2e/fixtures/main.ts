import '$lib/tokens.css';
// The contrast tests need the accessible colors: the default light tokens are Ant Design's own and do not
// reach WCAG AA for text (see tokens-accessible.css). In a <style> of its own, below, so that a test can take it out.
import accessibleTokens from '$lib/tokens-accessible.css?inline';
import { isProduction } from '$lib/internal/env';
import { fontsReady } from './font';
import { mount } from 'svelte';
import App from './App.svelte';
import DropdownLab from './DropdownLab.svelte';
import SpaceLab from './SpaceLab.svelte';
import DatePickerLab from './DatePickerLab.svelte';
import TimePickerLab from './TimePickerLab.svelte';
import FormLab from './FormLab.svelte';
import FormTightLab from './FormTightLab.svelte';
import GridLab from './GridLab.svelte';
import IconLab from './IconLab.svelte';
import MenuLab from './MenuLab.svelte';
import MenuTightLab from './MenuTightLab.svelte';
import MessageLab from './MessageLab.svelte';
import ModalLab from './ModalLab.svelte';
import ModalTightLab from './ModalTightLab.svelte';
import DrawerLab from './DrawerLab.svelte';
import NotificationLab from './NotificationLab.svelte';
import OverlayLab from './OverlayLab.svelte';
import PaginationLab from './PaginationLab.svelte';
import NarrowLab from './NarrowLab.svelte';
import PhoneLab from './PhoneLab.svelte';
import PopupLab from './PopupLab.svelte';
import PopupBoxLab from './PopupBoxLab.svelte';
import RadioLab from './RadioLab.svelte';
import SelectCasesLab from './SelectCasesLab.svelte';
import SelectLab from './SelectLab.svelte';
import SpinLab from './SpinLab.svelte';
import EmptyLab from './EmptyLab.svelte';
import InputLab from './InputLab.svelte';
import DatePickerLowLab from './DatePickerLowLab.svelte';
import DatePickerTightLab from './DatePickerTightLab.svelte';
import SelectTightLab from './SelectTightLab.svelte';
import LabelsTightLab from './LabelsTightLab.svelte';
import TableTightLab from './TableTightLab.svelte';
import TableEdgeLab from './TableEdgeLab.svelte';
import TagLab from './TagLab.svelte';
import ButtonLab from './ButtonLab.svelte';
import ButtonColorLab from './ButtonColorLab.svelte';
import AlertLab from './AlertLab.svelte';
import DividerLab from './DividerLab.svelte';
import ConfigProviderLab from './ConfigProviderLab.svelte';
import BadgeLab from './BadgeLab.svelte';
import SkeletonLab from './SkeletonLab.svelte';
import TabsLab from './TabsLab.svelte';
import CardLab from './CardLab.svelte';
import TooltipLab from './TooltipLab.svelte';
import PopoverLab from './PopoverLab.svelte';
import PopconfirmLab from './PopconfirmLab.svelte';
import TypographyLab from './TypographyLab.svelte';
import VirtualListLab from './VirtualListLab.svelte';
import TreeLab from './TreeLab.svelte';
import TableLab from './TableLab.svelte';
import TableSpeechLab from './TableSpeechLab.svelte';
import FieldClickLab from './FieldClickLab.svelte';
import RoomLab from './RoomLab.svelte';
import PopupCasesLab from './PopupCasesLab.svelte';

const accessible = document.createElement('style');
accessible.dataset.stand = 'tokens-accessible';
accessible.textContent = accessibleTokens;
document.head.append(accessible);

// What the library takes this build for (e2e/stand-build.spec.ts).
document.documentElement.dataset.standBuild = isProduction() ? 'production' : 'development';

const target = document.getElementById('app');
if (!target) {
  throw new Error('Root element #app not found');
}

// `/#popup` opens the lab of the popup primitive, `/#popup-box` the one of panels in a box that clips them, `/#select` the one of the Select (`/#select-cases` the one whose props a test sets), `/#tooltip` the one of the
// Tooltip, `/#popover` the one of the Popover, `/#popconfirm` the one of the Popconfirm, `/#radio` the one of the Radio, `/#grid` the one of the Row and Col, `/#menu` the one of the Menu, `/#message` the one of the
// Message, `/#spin` the one of the Spin and `/#overlay` the one of the overlay primitives, `/#modal` the one of the Modal, `/#form` the one of the Form, `/#form-tight` the one of forms with long texts and little room, `/#notification` the one of the Notification, `/#icon` the one of the public Icon, `/#typography` the one of the Typography, `/#dropdown` the one of the Dropdown, `/#space` the one of the Space, `/#date-picker` the one of the DatePicker, `/#time-picker` the one of the TimePicker, `/#drawer` the one of the Drawer, `/#pagination` the one of the Pagination, `/#empty` the one of the Empty, `/#vlist` the one of the virtual list, `/#tree` the one of the Tree, `/#table` the one of the Table (`/#table-speech` its small one for the screen reader), `/#narrow` the one of controls with less room than they ask for, `/#field-click` the one of a click on the box of a field, `/#tag` the one of the Tag, `/#divider` the one of the Divider, `/#input` the one of input fields with little room, `/#alert` the one of the Alert, `/#room` the one of components with no room where they were asked to be; every other URL is the component page.
const pages: Record<string, typeof App> = {
  '#vlist': VirtualListLab,
  '#input': InputLab,
  '#date-picker-low': DatePickerLowLab,
  '#date-picker-tight': DatePickerTightLab,
  '#select-tight': SelectTightLab,
  '#menu-tight': MenuTightLab,
  '#modal-tight': ModalTightLab,
  '#table-tight': TableTightLab,
  '#table-edge': TableEdgeLab,
  '#button': ButtonLab,
  '#button-colors': ButtonColorLab,
  '#labels-tight': LabelsTightLab,
  '#tree': TreeLab,
  '#table': TableLab,
  '#table-speech': TableSpeechLab,
  '#space': SpaceLab,
  '#date-picker': DatePickerLab,
  '#time-picker': TimePickerLab,
  '#popup': PopupLab,
  '#popup-box': PopupBoxLab,
  '#select': SelectLab,
  '#select-cases': SelectCasesLab,
  '#tooltip': TooltipLab,
  '#popover': PopoverLab,
  '#popconfirm': PopconfirmLab,
  '#radio': RadioLab,
  '#grid': GridLab,
  '#menu': MenuLab,
  '#message': MessageLab,
  '#spin': SpinLab,
  '#empty': EmptyLab,
  '#tag': TagLab,
  '#alert': AlertLab,
  '#divider': DividerLab,
  '#config-provider': ConfigProviderLab,
  '#badge': BadgeLab,
  '#skeleton': SkeletonLab,
  '#tabs': TabsLab,
  '#card': CardLab,
  '#overlay': OverlayLab,
  '#modal': ModalLab,
  '#drawer': DrawerLab,
  '#pagination': PaginationLab,
  '#narrow': NarrowLab,
  '#phone': PhoneLab,
  '#form': FormLab,
  '#form-tight': FormTightLab,
  '#notification': NotificationLab,
  '#icon': IconLab,
  '#typography': TypographyLab,
  '#dropdown': DropdownLab,
  '#field-click': FieldClickLab,
  '#room': RoomLab,
  '#popup-cases': PopupCasesLab
};
// After the font is loaded (font.ts): a width must not change under a running test.
fontsReady.then(() => mount(pages[location.hash] ?? App, { target }));
