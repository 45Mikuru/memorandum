import { LocationIconId, LocationItem, MemoEntry, MemoTag } from '../types';

export const LOCATION_ICON_OPTIONS: { id: LocationIconId; label: string }[] = [
  { id: 'pool', label: '泳池' },
  { id: 'school', label: '學校' },
  { id: 'fitness_center', label: '健身房' },
  { id: 'work', label: '公司' },
  { id: 'local_cafe', label: '咖啡廳' },
  { id: 'local_library', label: '圖書館' },
  { id: 'place', label: '其他' },
];

export const QUICK_ITEM_SUGGESTIONS = ['鑰匙', '錢包', '水壺', '雨傘'];

export const MEMO_TAG_OPTIONS: MemoTag[] = ['重要', '臨時補充', '借還物品', '採買清單'];

export const INITIAL_LOCATIONS: LocationItem[] = [
  {
    id: 'school',
    name: '學校',
    icon: 'school',
    gpsActive: true,
    isCurrentGps: true,
    frequent: true,
    distance: '距 12m',
    address: '台北市大安區羅斯福路四段 1 號',
    coords: '25.0173° N, 121.5398° E',
    radius: '200m',
    trigger: '到達提醒',
    items: [
      { id: 's1', name: '課本', checked: true },
      { id: 's2', name: '筆記本', checked: true },
      { id: 's3', name: '學生證', checked: false },
    ],
  },
  {
    id: 'gym',
    name: '健身房',
    icon: 'fitness_center',
    gpsActive: true,
    isCurrentGps: false,
    frequent: true,
    distance: '距 1.4km',
    address: '台北市大安區新生南路三段 88 號',
    coords: '25.0212° N, 121.5345° E',
    radius: '200m',
    trigger: '出門前提醒',
    items: [
      { id: 'g1', name: '運動服', checked: false },
      { id: 'g2', name: '水壺', checked: true },
      { id: 'g3', name: '毛巾', checked: false },
    ],
  },
  {
    id: 'office',
    name: '公司',
    icon: 'work',
    gpsActive: true,
    isCurrentGps: false,
    frequent: true,
    distance: '距 3.2km',
    address: '台北市信義區松仁路 97 號',
    coords: '25.0339° N, 121.5683° E',
    radius: '200m',
    trigger: '雙重提醒',
    items: [
      { id: 'o1', name: '員工識別證', checked: true },
      { id: 'o2', name: '筆電充電器', checked: false },
      { id: 'o3', name: '保溫杯', checked: true },
    ],
  },
  {
    id: 'cafe',
    name: '巷口咖啡廳',
    icon: 'local_cafe',
    gpsActive: false,
    isCurrentGps: false,
    frequent: false,
    distance: '距 650m',
    address: '台北市大安區溫州街 48 巷 6 號',
    coords: '25.0205° N, 121.5321° E',
    radius: '100m',
    trigger: '出門前提醒',
    items: [
      { id: 'c1', name: '降噪耳機', checked: false },
      { id: 'c2', name: '平板電腦', checked: false },
      { id: 'c3', name: '行動電源', checked: false },
    ],
  },
];

export const INITIAL_MEMOS: MemoEntry[] = [
  {
    id: 'memo-1',
    locationName: '學校',
    title: '期中實驗報告與還書',
    body: '下午兩點前要交實驗報告給助教，離開前順便去總圖還兩本書。',
    tag: '重要',
    syncOnArrival: true,
    repeat: '僅本次',
    createdAt: '2026-12-09T08:00:00',
  },
  {
    id: 'memo-2',
    locationName: '健身房',
    title: '運動後補充乳清',
    body: '記得檢查置物櫃鑰匙，練完順路買無糖豆漿。',
    tag: '臨時補充',
    syncOnArrival: true,
    repeat: '每次到達',
    createdAt: '2026-12-08T18:30:00',
  },
];
