/** Chinese (Simplified). */
import calendar from 'dayjs/locale/zh-cn.js';
import type { Locale } from '../../internal/config/locale.js';

const zhCn: Locale = {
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
  },
  // The other components (specs/config-provider.md, Q4).
  empty: { description: '暂无数据' },
  modal: { okText: '确定', cancelText: '取消', close: '关闭' },
  popconfirm: { okText: '确定', cancelText: '取消' },
  pagination: {
    label: '分页',
    prevPage: '上一页',
    nextPage: '下一页',
    prev5: '向前 5 页',
    next5: '向后 5 页',
    prev3: '向前 3 页',
    next3: '向后 3 页',
    page: '页码',
    pageNumber: (page: number) => `第 ${page} 页`,
    itemsPerPage: '条/页',
    pageSize: '每页条数',
    jumpTo: '跳至',
    jumpToUnit: '页',
    jumpToConfirm: '确定'
  },
  table: {
    emptyText: '暂无数据',
    filterTitle: '筛选菜单',
    filterConfirm: '确定',
    filterReset: '重置',
    filterEmptyText: '无筛选项',
    filterCheckAll: '全选',
    filterSearchPlaceholder: '在筛选项中搜索',
    selectAll: '全选当页',
    selectInvert: '反选当页',
    selectNone: '清空所有',
    selectionAll: '全选所有',
    selectRow: '选择行',
    selectionMenu: '选择菜单',
    sortTitle: '排序',
    triggerAsc: '点击升序',
    triggerDesc: '点击降序',
    cancelSort: '取消排序',
    expand: '展开行',
    collapse: '收起行',
    expandAll: '展开全部行',
    collapseAll: '收起全部行',
    resizeColumn: '调整列宽',
    loading: '加载中'
  },
  tabs: { add: '添加标签页', remove: '关闭', more: '更多标签页' },
  select: { clear: '清除', remove: '删除', resultsText: (count: number) => `${count} 个结果` },
  input: { clear: '清除', showPassword: '显示密码' },
  typography: { copy: '复制', copied: '已复制', edit: '编辑', expand: '展开', collapse: '收起' },
  form: {
    optional: '（可选）',
    tooltip: '更多信息',
    validateMessages: {
      default: '字段 ${name} 校验出错',
      required: '请填写 ${name}',
      enum: '${name} 必须是 ${enum} 之一',
      whitespace: '${name} 不能为空',
      date: {
        format: '${name} 的日期格式无效',
        parse: '${name} 无法解析为日期',
        invalid: '${name} 是无效日期'
      },
      types: {
        string: '${name} 不是有效的 ${type}',
        method: '${name} 不是有效的 ${type}',
        array: '${name} 不是有效的 ${type}',
        object: '${name} 不是有效的 ${type}',
        number: '${name} 不是有效的 ${type}',
        date: '${name} 不是有效的 ${type}',
        boolean: '${name} 不是有效的 ${type}',
        integer: '${name} 不是有效的 ${type}',
        float: '${name} 不是有效的 ${type}',
        regexp: '${name} 不是有效的 ${type}',
        email: '${name} 不是有效的邮箱地址',
        tel: '${name} 不是有效的电话号码',
        url: '${name} 不是有效的网址',
        hex: '${name} 不是有效的 ${type}'
      },
      string: {
        len: '${name} 须为 ${len} 个字符',
        min: '${name} 至少 ${min} 个字符',
        max: '${name} 最多 ${max} 个字符',
        range: '${name} 须在 ${min} 到 ${max} 个字符之间'
      },
      number: {
        len: '${name} 必须等于 ${len}',
        min: '${name} 不能小于 ${min}',
        max: '${name} 不能大于 ${max}',
        range: '${name} 须在 ${min} 到 ${max} 之间'
      },
      array: {
        len: '${name} 须为 ${len} 项',
        min: '${name} 至少 ${min} 项',
        max: '${name} 最多 ${max} 项',
        range: '${name} 须在 ${min} 到 ${max} 项之间'
      },
      pattern: { mismatch: '${name} 与模式 ${pattern} 不匹配' }
    }
  },
  alert: { info: '信息', success: '成功', warning: '警告', error: '错误', close: '关闭' },
  checkbox: { required: '必填' },
  tag: { close: '关闭' },
  drawer: { close: '关闭', resize: '调整大小' },
  menu: { more: '更多' },
  message: { info: '信息', success: '成功', error: '错误', warning: '警告', loading: '加载中', close: '关闭' },
  notification: { open: '', info: '信息', success: '成功', error: '错误', warning: '警告', close: '关闭' }
};

export default zhCn;
