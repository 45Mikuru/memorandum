import { useState, useEffect, useCallback } from 'react';
import {
  INITIAL_LOCATIONS,
  INITIAL_MEMOS,
} from '../data/initialData';
import {
  LocationIconId,
  LocationItem,
  MemoEntry,
  MemoRepeat,
  MemoTag,
  RadiusOption,
  TriggerMode,
} from '../types';

const STORAGE_KEY_LOCATIONS = 'carryon_locations_v1';
const STORAGE_KEY_MEMOS = 'carryon_memos_v1';
const STORAGE_KEY_ACTIVE_LOC = 'carryon_active_location_v1';

const TRIGGER_CYCLE: TriggerMode[] = ['到達提醒', '出門前提醒', '雙重提醒'];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface AddLocationPayload {
  name: string;
  icon: LocationIconId;
  address: string;
  coords: string;
  radius: RadiusOption;
  trigger: TriggerMode;
  items: string[];
}

export interface AddMemoPayload {
  locationName: string;
  title: string;
  body: string;
  tag: MemoTag;
  syncOnArrival: boolean;
  repeat: MemoRepeat;
}

export function useCarryOnStore() {
  const [locations, setLocations] = useState<LocationItem[]>(() =>
    loadFromStorage<LocationItem[]>(STORAGE_KEY_LOCATIONS, INITIAL_LOCATIONS)
  );
  const [memos, setMemos] = useState<MemoEntry[]>(() =>
    loadFromStorage<MemoEntry[]>(STORAGE_KEY_MEMOS, INITIAL_MEMOS)
  );
  const [activeLocationId, setActiveLocationId] = useState<string>(() =>
    loadFromStorage<string>(STORAGE_KEY_ACTIVE_LOC, 'school')
  );
  const [gpsStatusText, setGpsStatusText] = useState<string>('GPS 訊號良好');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_LOCATIONS, JSON.stringify(locations));
    } catch {
      // Ignore storage quota errors
    }
  }, [locations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_MEMOS, JSON.stringify(memos));
    } catch {
      // Ignore storage quota errors
    }
  }, [memos]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_ACTIVE_LOC, JSON.stringify(activeLocationId));
    } catch {
      // Ignore storage quota errors
    }
  }, [activeLocationId]);

  const activeLocation =
    locations.find((l) => l.id === activeLocationId) ?? locations[0];

  const toggleItem = useCallback((locationId: string, itemId: string) => {
    setLocations((prev) =>
      prev.map((loc) => {
        if (loc.id !== locationId) return loc;
        return {
          ...loc,
          items: loc.items.map((item) =>
            item.id === itemId ? { ...item, checked: !item.checked } : item
          ),
        };
      })
    );
  }, []);

  const addItemToLocation = useCallback((locationId: string, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setLocations((prev) =>
      prev.map((loc) => {
        if (loc.id !== locationId) return loc;
        return {
          ...loc,
          items: [
            ...loc.items,
            {
              id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              name: trimmed,
              checked: false,
            },
          ],
        };
      })
    );
  }, []);

  const removeItemFromLocation = useCallback((locationId: string, itemId: string) => {
    setLocations((prev) =>
      prev.map((loc) => {
        if (loc.id !== locationId) return loc;
        return {
          ...loc,
          items: loc.items.filter((item) => item.id !== itemId),
        };
      })
    );
  }, []);

  const cycleLocationTrigger = useCallback((locationId: string) => {
    setLocations((prev) =>
      prev.map((loc) => {
        if (loc.id !== locationId) return loc;
        const idx = TRIGGER_CYCLE.indexOf(loc.trigger);
        const nextTrigger = TRIGGER_CYCLE[(idx + 1) % TRIGGER_CYCLE.length];
        return {
          ...loc,
          trigger: nextTrigger,
          gpsActive: nextTrigger !== '出門前提醒',
        };
      })
    );
  }, []);

  const markAllItemsChecked = useCallback((locationId: string) => {
    setLocations((prev) =>
      prev.map((loc) => {
        if (loc.id !== locationId) return loc;
        return {
          ...loc,
          items: loc.items.map((item) => ({ ...item, checked: true })),
        };
      })
    );
  }, []);

  const addLocation = useCallback((payload: AddLocationPayload): LocationItem => {
    const newLoc: LocationItem = {
      id: `loc_${Date.now()}`,
      name: payload.name.trim(),
      icon: payload.icon,
      gpsActive: payload.trigger !== '出門前提醒',
      isCurrentGps: false,
      frequent: true,
      distance: '已儲存座標',
      address: payload.address.trim(),
      coords: payload.coords.trim(),
      radius: payload.radius,
      trigger: payload.trigger,
      items: payload.items.map((itemName, idx) => ({
        id: `custom_${Date.now()}_${idx}`,
        name: itemName,
        checked: false,
      })),
    };
    setLocations((prev) => [newLoc, ...prev]);
    setActiveLocationId(newLoc.id);
    return newLoc;
  }, []);

  const refreshGpsLocation = useCallback(() => {
    setGpsStatusText('重新定位中...');
    const finishSync = () => {
      const current = locations.find((l) => l.isCurrentGps);
      if (current) {
        setActiveLocationId(current.id);
      }
      setGpsStatusText('已同步 GPS 定位');
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          finishSync();
        },
        () => {
          window.setTimeout(finishSync, 350);
        },
        { timeout: 2500 }
      );
    } else {
      window.setTimeout(finishSync, 350);
    }
  }, [locations]);

  const addMemo = useCallback((payload: AddMemoPayload): MemoEntry => {
    const newMemo: MemoEntry = {
      id: `memo_${Date.now()}`,
      locationName: payload.locationName,
      title: payload.title.trim(),
      body: payload.body.trim(),
      tag: payload.tag,
      syncOnArrival: payload.syncOnArrival,
      repeat: payload.repeat,
      createdAt: new Date().toISOString(),
    };
    setMemos((prev) => [newMemo, ...prev]);
    return newMemo;
  }, []);

  const deleteMemo = useCallback((memoId: string) => {
    setMemos((prev) => prev.filter((m) => m.id !== memoId));
  }, []);

  return {
    locations,
    memos,
    activeLocation,
    activeLocationId,
    setActiveLocationId,
    gpsStatusText,
    toggleItem,
    addItemToLocation,
    removeItemFromLocation,
    cycleLocationTrigger,
    markAllItemsChecked,
    addLocation,
    refreshGpsLocation,
    addMemo,
    deleteMemo,
  };
}
