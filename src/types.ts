export type TriggerMode = '到達提醒' | '出門前提醒' | '雙重提醒';

export type LocationIconId =
  | 'school'
  | 'fitness_center'
  | 'work'
  | 'local_cafe'
  | 'pool'
  | 'local_library'
  | 'place';

export type RadiusOption = '100m' | '200m' | '500m';

export type MemoTag = '重要' | '臨時補充' | '借還物品' | '採買清單';

export type MemoRepeat = '僅本次' | '每次到達';

export type AppScreen = 'overview' | 'add-location' | 'add-memo' | 'notification-preview';

export type OverviewTab = 'locations' | 'memos';

export type LocationFilter = 'all' | 'gps' | 'frequent';

export interface ChecklistItem {
  id: string;
  name: string;
  checked: boolean;
}

export interface LocationItem {
  id: string;
  name: string;
  icon: LocationIconId;
  gpsActive: boolean;
  isCurrentGps: boolean;
  frequent: boolean;
  distance: string;
  address?: string;
  coords?: string;
  radius: RadiusOption;
  trigger: TriggerMode;
  items: ChecklistItem[];
}

export interface MemoEntry {
  id: string;
  locationName: string;
  title: string;
  body: string;
  tag: MemoTag;
  syncOnArrival: boolean;
  repeat: MemoRepeat;
  createdAt: string;
}
