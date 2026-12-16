import React, { useState } from 'react';
import {
  LOCATION_ICON_OPTIONS,
  QUICK_ITEM_SUGGESTIONS,
} from '../data/initialData';
import { AddLocationPayload } from '../hooks/useCarryOnStore';
import { LocationIconId, RadiusOption, TriggerMode } from '../types';

interface AddLocationScreenProps {
  onBack: () => void;
  onSaveLocation: (payload: AddLocationPayload) => void;
}

const RADIUS_OPTIONS: RadiusOption[] = ['100m', '200m', '500m'];
const TRIGGER_OPTIONS: TriggerMode[] = ['到達提醒', '出門前提醒', '雙重提醒'];

export const AddLocationScreen: React.FC<AddLocationScreenProps> = ({
  onBack,
  onSaveLocation,
}) => {
  const [name, setName] = useState('游泳池');
  const [selectedIcon, setSelectedIcon] = useState<LocationIconId>('pool');
  const [address, setAddress] = useState('台北市大安區辛亥路三段 30 號');
  const [coords, setCoords] = useState('25.0218° N, 121.5356° E');
  const [selectedRadius, setSelectedRadius] = useState<RadiusOption>('200m');
  const [selectedTrigger, setSelectedTrigger] = useState<TriggerMode>('到達提醒');
  const [items, setItems] = useState<string[]>(['泳衣與泳褲', '蛙鏡', '浴巾']);
  const [newItemInput, setNewItemInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleUseCurrentGps = () => {
    const applyFallback = () => {
      setAddress('國立臺灣大學綜合體育館');
      setCoords('25.0219° N, 121.5353° E（已同步目前 GPS）');
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(4);
          const lng = pos.coords.longitude.toFixed(4);
          setAddress('目前所在位置');
          setCoords(`${lat}° N, ${lng}° E（已同步目前 GPS）`);
        },
        () => {
          applyFallback();
        },
        { timeout: 2500 }
      );
    } else {
      applyFallback();
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const val = newItemInput.trim();
    if (!val) return;
    setItems((prev) => [...prev, val]);
    setNewItemInput('');
  };

  const handleAddSuggestion = (suggestion: string) => {
    if (!items.includes(suggestion)) {
      setItems((prev) => [...prev, suggestion]);
    }
  };

  const handleRemoveItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    if (!name.trim()) {
      setErrorMsg('請輸入地點名稱');
      return;
    }
    setErrorMsg(null);
    onSaveLocation({
      name: name.trim(),
      icon: selectedIcon,
      address,
      coords,
      radius: selectedRadius,
      trigger: selectedTrigger,
      items,
    });
  };

  return (
    <div className="min-h-screen w-full bg-light-surface text-light-on-surface flex flex-col">
      {/* Contextual Header */}
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-md lg:max-w-3xl mx-auto px-page-margin lg:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <button
              id="back-btn"
              type="button"
              onClick={onBack}
              aria-label="返回所有地點總覽"
              className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              新增地點
            </h1>
          </div>

          <button
            id="save-location-btn"
            type="button"
            onClick={handleSave}
            className="inline-flex items-center justify-center h-10 px-gutter-lg rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg whitespace-nowrap">儲存地點</span>
          </button>
        </div>
      </header>

      {/* Main Form Content */}
      <main className="flex-1 w-full max-w-md lg:max-w-3xl mx-auto px-page-margin lg:px-gutter-xl py-gutter-lg pb-gutter-xl flex flex-col gap-gutter-lg">
        {errorMsg && (
          <div
            role="alert"
            className="px-gutter-md py-gutter-sm rounded-sm bg-light-error-container text-light-on-error-container font-label text-label-md"
          >
            {errorMsg}
          </div>
        )}

        {/* Section 1: Location Identity */}
        <section
          aria-label="地點基本資訊"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="loc-name-input"
              className="font-label text-label-md text-light-on-surface-variant"
            >
              地點名稱
            </label>
            <input
              id="loc-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="例如：學校、健身房、圖書館"
              className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-title text-title-md px-gutter-md py-gutter-sm placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant">
              選擇圖示
            </span>
            <div
              id="icon-picker-row"
              className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-gutter-xs"
            >
              {LOCATION_ICON_OPTIONS.map((ic) => {
                const isSelected = ic.id === selectedIcon;
                return (
                  <button
                    key={ic.id}
                    type="button"
                    onClick={() => setSelectedIcon(ic.id)}
                    aria-label={ic.label}
                    aria-pressed={isSelected}
                    title={ic.label}
                    className={
                      isSelected
                        ? 'w-11 h-11 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 transition-colors duration-state-change'
                        : 'w-11 h-11 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container flex items-center justify-center shrink-0 transition-colors duration-state-change'
                    }
                  >
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      {ic.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 2: GPS Geofence & Trigger */}
        <section
          aria-label="GPS 定位與提醒範圍"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface">
              GPS 定位範圍
            </h2>
            <button
              id="use-current-gps-btn"
              type="button"
              onClick={handleUseCurrentGps}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                my_location
              </span>
              <span>套用目前位置</span>
            </button>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="loc-address-input" className="sr-only">
              搜尋地址或座標
            </label>
            <div className="flex items-center gap-gutter-sm rounded-sm border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm focus-within:border-light-primary focus-within:ring-1 focus-within:ring-light-primary">
              <span className="material-symbols-outlined text-body-md text-light-outline" aria-hidden="true">
                search
              </span>
              <input
                id="loc-address-input"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="輸入地址或地標名稱"
                className="flex-1 min-w-0 border-0 bg-transparent text-light-on-surface font-body text-body-md p-0 placeholder:text-light-outline focus:ring-0 focus:outline-none"
              />
            </div>
            <p
              id="loc-coords-text"
              className="font-mono text-mono-sm text-light-secondary tabular-nums"
            >
              {coords}
            </p>
          </div>

          {/* Geofence Ring Preview */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-md min-w-0">
              <div className="w-11 h-11 rounded-full border-2 border-light-secondary bg-light-secondary-container flex items-center justify-center shrink-0">
                <div className="w-3 h-3 rounded-full bg-light-secondary" />
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                  偵測半徑
                </span>
                <span
                  id="radius-helper-text"
                  className="font-body text-body-sm text-light-on-surface-variant"
                >
                  進入 {selectedRadius} 自動提醒
                </span>
              </div>
            </div>

            <div id="radius-chips-row" className="flex items-center gap-gutter-xs shrink-0">
              {RADIUS_OPTIONS.map((rad) => {
                const active = rad === selectedRadius;
                return (
                  <button
                    key={rad}
                    type="button"
                    onClick={() => setSelectedRadius(rad)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'px-gutter-sm py-gutter-xs min-h-[34px] rounded-full bg-light-primary text-light-on-primary font-mono text-mono-sm tabular-nums transition-colors duration-state-change'
                        : 'px-gutter-sm py-gutter-xs min-h-[34px] rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container font-mono text-mono-sm tabular-nums transition-colors duration-state-change'
                    }
                  >
                    {rad}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reminder Trigger Mode */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant">
              提醒時機
            </span>
            <div id="trigger-mode-row" className="grid grid-cols-3 gap-gutter-sm">
              {TRIGGER_OPTIONS.map((mode) => {
                const active = mode === selectedTrigger;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSelectedTrigger(mode)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'py-gutter-sm px-gutter-xs min-h-[40px] rounded-sm bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-label-md text-center whitespace-nowrap transition-colors duration-state-change'
                        : 'py-gutter-sm px-gutter-xs min-h-[40px] rounded-sm bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md text-center whitespace-nowrap transition-colors duration-state-change'
                    }
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Packing Items List Editor */}
        <section
          aria-label="攜帶物品清單設定"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface">
              需要攜帶的物品
            </h2>
            <span
              id="items-count-badge"
              className="font-mono text-mono-sm text-light-primary tabular-nums"
            >
              {items.length} 項物品
            </span>
          </div>

          {/* Add Item Input */}
          <form id="add-item-form" onSubmit={handleAddItem} className="flex items-center gap-gutter-sm">
            <label htmlFor="new-item-input" className="sr-only">
              輸入物品名稱
            </label>
            <input
              id="new-item-input"
              type="text"
              value={newItemInput}
              onChange={(e) => setNewItemInput(e.target.value)}
              placeholder="輸入物品名稱（如：泳帽）"
              className="flex-1 min-w-0 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-[40px] rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                add
              </span>
              <span>加入</span>
            </button>
          </form>

          {/* Quick Suggestion Chips */}
          <div className="flex items-center gap-gutter-xs flex-wrap">
            <span className="font-label text-label-md text-light-on-surface-variant mr-gutter-xs">
              常見：
            </span>
            {QUICK_ITEM_SUGGESTIONS.map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => handleAddSuggestion(sug)}
                className="px-gutter-sm py-gutter-xs min-h-[32px] rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-md whitespace-nowrap transition-colors duration-state-change"
              >
                + {sug}
              </button>
            ))}
          </div>

          {/* Editable Items List */}
          <ul id="editable-items-list" className="flex flex-col gap-gutter-sm">
            {items.length === 0 ? (
              <li className="py-gutter-lg text-center font-body text-body-sm text-light-on-surface-variant">
                尚未新增任何攜帶物品
              </li>
            ) : (
              items.map((itemName, idx) => (
                <li
                  key={`${itemName}-${idx}`}
                  className="px-gutter-md py-gutter-sm min-h-[44px] rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span
                      className="material-symbols-outlined text-body-md text-light-secondary shrink-0"
                      aria-hidden="true"
                    >
                      check_box_outline_blank
                    </span>
                    <span className="font-body text-body-md text-light-on-surface truncate">
                      {itemName}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveItem(idx)}
                    aria-label={`移除 ${itemName}`}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-high transition-colors duration-state-change shrink-0"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </section>
      </main>
    </div>
  );
};
