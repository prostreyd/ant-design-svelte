/** Chinese (Simplified). */
import calendar from 'dayjs/locale/zh-cn.js';
import type { DatePickerLocale } from '../../internal/picker-core/locale.js';

const zhCn: DatePickerLocale = {
  calendar,
  texts: {
    placeholder: { date: '请选择日期', week: '请选择周', month: '请选择月份', quarter: '请选择季度', year: '请选择年份' },
    dialog: { date: '选择日期', week: '选择周', month: '选择月份', quarter: '选择季度', year: '选择年份' },
    range: {
      date: ['开始日期', '结束日期'], week: ['开始周', '结束周'], month: ['开始月份', '结束月份'], quarter: ['开始季度', '结束季度'], year: ['开始年份', '结束年份']
    },
    rangeDialog: {
      date: ['选择开始日期', '选择结束日期'], week: ['选择开始周', '选择结束周'], month: ['选择开始月份', '选择结束月份'], quarter: ['选择开始季度', '选择结束季度'], year: ['选择开始年份', '选择结束年份']
    },
    today: '今天',
    now: '此刻',
    hour: '时',
    minute: '分',
    second: '秒',
    period: '上午或下午',
    remove: '删除',
    ok: '确定',
    clear: '清除',
    previousMonth: '上个月',
    nextMonth: '下个月',
    previousYear: '上一年',
    nextYear: '下一年',
    previousDecade: '上一年代',
    nextDecade: '下一年代',
    previousCentury: '上一世纪',
    nextCentury: '下一世纪',
    chooseMonth: '选择月份',
    chooseYear: '选择年份',
    chooseDecade: '选择年代',
    week: '周',
    time: {
      placeholder: '请选择时间',
      dialog: '选择时间',
      range: ['开始时间', '结束时间'],
      rangeDialog: ['选择开始时间', '选择结束时间']
    },
    announce: { selected: '已选择', removed: '已移除' }
  },
  patterns: {
    monthButton: 'M月',
    yearButton: 'YYYY年',
    yearFirst: true,
    month: 'YYYY年M月',
    day: 'YYYY年M月D日',
    weekdayShort: 'dd',
    weekday: 'dddd',
    monthCell: 'M月'
  }
};

export default zhCn;
