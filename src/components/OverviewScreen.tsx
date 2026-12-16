import React, { useState } from 'react';
import {
  LocationFilter,
  LocationItem,
  MemoEntry,
  OverviewTab,
} from '../types';

interface OverviewScreenProps {
  locations: LocationItem[];
  memos: MemoEntry[];
  activeLocation: LocationItem;
  activeLocationId: string;
  activeTab: OverviewTab;
  gpsStatusText: string;
  onTabChange: (tab: OverviewTab) => void;
  onSelectLocation: (locationId: string) => void;
  onToggleItem: (locationId: string, itemId: string) => void;
  onAddItem: (locationId: string, name: string) => void;
  onRemoveItem: (locationId: string, itemId: string) => void;
  onCycleTrigger: (locationId: string) => void;
  onRefreshGps: () => void;
  onNavigateAddLocation: () => void;
  onNavigateAddMemo: () => void;
  onNavigateNotificationPreview: () => void;
  onDeleteMemo: (memoId: string) => void;
}

export const OverviewScreen: React.FC<OverviewScreenProps> = ({
  locations,
  memos,
  activeLocation,
  activeLocationId,
  activeTab,
  gpsStatusText,
  onTabChange,
  onSelectLocation,
  onToggleItem,
  onAddItem,
  onRemoveItem,
  onCycleTrigger,
  onRefreshGps,
  onNavigateAddLocation,
  onNavigateAddMemo,
  onNavigateNotificationPreview,
  onDeleteMemo,
}) => {
  const [filter, setFilter] = useState<LocationFilter>('all');
  const [quickItemInput, setQuickItemInput] = useState('');

  const doneCount = activeLocation.items.filter((i) => i.checked).length;
  const totalCount = activeLocation.items.length;
  const progressPct = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  const filteredLocations = locations.filter((loc) => {
    if (filter === 'gps') return loc.gpsActive;
    if (filter === 'frequent') return loc.frequent;
    return true;
  });

  const handleQuickAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickItemInput.trim()) return;
    onAddItem(activeLocation.id, quickItemInput);
    setQuickItemInput('');
  };

  return (
    <div className="min-h-screen w-full bg-light-surface text-light-on-surface flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-md lg:max-w-6xl mx-auto px-page-margin lg:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          {/* Brand Zone */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                luggage
              </span>
            </div>
            <div>
              <h1 className="font-display text-display-lg-mobile text-light-on-surface leading-none whitespace-nowrap">
                隨行清單
              </h1>
              <p className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
                GPS 地點隨身提醒
              </p>
            </div>
          </div>

          {/* Desktop Center Nav Links */}
          <nav
            aria-label="桌面版頁面切換"
            className="hidden lg:flex items-center gap-gutter-xl"
          >
            <button
              type="button"
              onClick={() => onTabChange('locations')}
              className={`py-gutter-xs font-label text-label-lg whitespace-nowrap shrink-0 border-b-2 transition-colors duration-state-change ease-state-change ${
                activeTab === 'locations'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              地點清單
            </button>
            <button
              type="button"
              onClick={() => onTabChange('memos')}
              className={`py-gutter-xs font-label text-label-lg whitespace-nowrap shrink-0 border-b-2 transition-colors duration-state-change ease-state-change inline-flex items-center gap-gutter-xs ${
                activeTab === 'memos'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span>備忘錄</span>
              <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                ({memos.length})
              </span>
            </button>
            <button
              type="button"
              onClick={onNavigateNotificationPreview}
              className="py-gutter-xs font-label text-label-lg whitespace-nowrap shrink-0 border-b-2 border-transparent text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
            >
              通知預覽
            </button>
          </nav>

          {/* Actions Zone */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              id="gps-refresh-btn"
              type="button"
              onClick={onRefreshGps}
              aria-label="重新偵測 GPS 定位"
              title="重新偵測 GPS 定位"
              className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                my_location
              </span>
            </button>

            <button
              id="open-add-location-btn"
              type="button"
              onClick={onNavigateAddLocation}
              className="inline-flex items-center justify-center gap-gutter-xs h-10 px-gutter-md rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add_location_alt
              </span>
              <span className="font-label text-label-lg whitespace-nowrap">新增地點</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md lg:max-w-6xl mx-auto px-page-margin lg:px-gutter-xl py-gutter-lg lg:py-gutter-xl pb-24 lg:pb-gutter-xl flex flex-col gap-gutter-xl">
        {activeTab === 'locations' ? (
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Column (Mobile: top; Desktop: 7 cols) */}
            <div className="w-full lg:col-span-7 flex flex-col gap-gutter-xl">
              {/* Quick Location Switcher Strip */}
              <section aria-label="快速切換地點" className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    快速切換或模擬定位
                  </span>
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      id="gps-status-text"
                      className="font-mono text-mono-sm text-light-secondary tabular-nums"
                    >
                      {gpsStatusText}
                    </span>
                    <button
                      type="button"
                      onClick={onNavigateNotificationPreview}
                      className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap"
                    >
                      通知預覽
                    </button>
                  </div>
                </div>

                <div
                  id="quick-switcher-row"
                  className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-gutter-xs"
                >
                  {locations.map((loc) => {
                    const isSelected = loc.id === activeLocationId;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => onSelectLocation(loc.id)}
                        aria-pressed={isSelected}
                        className={
                          isSelected
                            ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-primary text-light-on-primary shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
                            : 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
                        }
                      >
                        <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                          {loc.isCurrentGps ? 'my_location' : loc.icon}
                        </span>
                        <span className="font-label text-label-md whitespace-nowrap">
                          {loc.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Active Location Spotlight Card */}
              <section aria-label="目前焦點地點清單">
                <article
                  id="spotlight-card"
                  className="bg-light-surface-container-lowest border-2 border-light-primary rounded p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex items-start gap-gutter-md min-w-0">
                      <div className="w-11 h-11 rounded bg-light-surface-variant text-light-on-surface-variant flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                          {activeLocation.icon}
                        </span>
                      </div>
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <div className="flex items-center gap-gutter-sm flex-wrap">
                          <h2
                            id="spotlight-title"
                            className="font-headline text-headline-md text-light-on-surface"
                          >
                            {activeLocation.name}
                          </h2>
                          {activeLocation.isCurrentGps && (
                            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap">
                              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                                near_me
                              </span>
                              <span>目前位置</span>
                            </span>
                          )}
                        </div>
                        <p
                          id="spotlight-meta"
                          className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                        >
                          {activeLocation.isCurrentGps
                            ? `GPS 已定位 · ${activeLocation.distance}`
                            : `${activeLocation.gpsActive ? '已啟用 GPS 偵測' : '手動切換預覽'} · ${activeLocation.distance}`}
                        </p>
                      </div>
                    </div>

                    <button
                      id="spotlight-trigger-btn"
                      type="button"
                      onClick={() => onCycleTrigger(activeLocation.id)}
                      title="點擊切換提醒時機"
                      className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs min-h-[34px] rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                    >
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        notifications_active
                      </span>
                      <span className="font-label text-label-md whitespace-nowrap">
                        {activeLocation.trigger}
                      </span>
                    </button>
                  </header>

                  {/* Progress Row */}
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface-variant">
                        攜帶準備進度
                      </span>
                      <span
                        id="spotlight-progress-text"
                        className="font-mono text-mono-sm text-light-primary tabular-nums"
                      >
                        {doneCount}/{totalCount} 已備妥
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                      <div
                        className="h-full bg-light-secondary rounded-full transition-all duration-state-change ease-state-change"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Checklist Items */}
                  <fieldset
                    id="spotlight-checklist"
                    aria-label="攜帶物品清單"
                    className="flex flex-col gap-gutter-sm pt-gutter-xs"
                  >
                    {activeLocation.items.length === 0 ? (
                      <p className="py-gutter-md text-center font-body text-body-sm text-light-on-surface-variant">
                        尚未設定攜帶物品，可在下方快速新增。
                      </p>
                    ) : (
                      activeLocation.items.map((item) => (
                        <div
                          key={item.id}
                          className="group flex items-center justify-between gap-gutter-sm p-gutter-sm min-h-[44px] rounded-sm bg-light-surface-container-low hover:bg-light-surface-container transition-colors duration-state-change"
                        >
                          <label className="flex-1 flex items-center gap-gutter-md cursor-pointer select-none min-w-0">
                            <input
                              type="checkbox"
                              checked={item.checked}
                              onChange={() => onToggleItem(activeLocation.id, item.id)}
                              className="w-5 h-5 rounded-sm border-light-outline text-light-secondary focus:ring-light-secondary cursor-pointer shrink-0"
                            />
                            <span
                              className={
                                item.checked
                                  ? 'font-body text-body-md text-light-on-surface-variant line-through truncate'
                                  : 'font-body text-body-md text-light-on-surface truncate'
                              }
                            >
                              {item.name}
                            </span>
                          </label>

                          <div className="flex items-center gap-gutter-sm shrink-0">
                            <span
                              className={
                                item.checked
                                  ? 'font-label text-label-md text-light-secondary whitespace-nowrap'
                                  : 'font-label text-label-md text-light-on-surface-variant whitespace-nowrap'
                              }
                            >
                              {item.checked ? '已帶' : '未確認'}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(activeLocation.id, item.id)}
                              aria-label={`移除 ${item.name}`}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-light-outline hover:text-light-error hover:bg-light-surface-container-high transition-colors duration-state-change opacity-70 group-hover:opacity-100 focus-visible:opacity-100"
                            >
                              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                                close
                              </span>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </fieldset>

                  {/* Inline Quick Add Item */}
                  <form
                    id="quick-add-item-form"
                    onSubmit={handleQuickAddSubmit}
                    className="pt-gutter-md border-t border-light-outline-variant flex items-center gap-gutter-sm"
                  >
                    <label htmlFor="quick-add-item-input" className="sr-only">
                      新增物品名稱
                    </label>
                    <input
                      id="quick-add-item-input"
                      type="text"
                      value={quickItemInput}
                      onChange={(e) => setQuickItemInput(e.target.value)}
                      placeholder="輸入要補充的物品（如：雨傘）"
                      className="flex-1 min-w-0 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-[40px] rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        add
                      </span>
                      <span>新增物品</span>
                    </button>
                  </form>
                </article>
              </section>
            </div>

            {/* Right Column (Mobile: bottom; Desktop: 5 cols) */}
            <section
              aria-label="所有已儲存地點"
              className="w-full lg:col-span-5 flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  所有地點
                </h2>
                <span
                  id="location-count-label"
                  className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                >
                  {filteredLocations.length} 個地點
                </span>
              </div>

              {/* Filter Chips */}
              <div id="filter-chips-row" className="flex items-center gap-gutter-sm flex-wrap">
                {[
                  { key: 'all' as const, label: '全部' },
                  { key: 'gps' as const, label: '已啟用 GPS' },
                  { key: 'frequent' as const, label: '常去地點' },
                ].map((opt) => {
                  const isActive = filter === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setFilter(opt.key)}
                      aria-pressed={isActive}
                      className={
                        isActive
                          ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[34px] rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap transition-colors duration-state-change ease-state-change'
                          : 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[34px] rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md whitespace-nowrap transition-colors duration-state-change ease-state-change'
                      }
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Location Cards Stack */}
              <div id="locations-list" className="grid grid-cols-1 gap-gutter-md">
                {filteredLocations.map((loc) => {
                  const done = loc.items.filter((i) => i.checked).length;
                  const total = loc.items.length;
                  const isFocused = loc.id === activeLocationId;

                  return (
                    <div
                      key={loc.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        onSelectLocation(loc.id);
                        if (window.innerWidth < 1024) {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectLocation(loc.id);
                        }
                      }}
                      className={
                        isFocused
                          ? 'bg-light-surface-container-lowest border-2 border-light-primary rounded p-gutter-lg flex flex-col gap-gutter-sm cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
                          : 'bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
                      }
                    >
                      <header className="flex items-center justify-between gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm flex-wrap">
                          <span
                            className="material-symbols-outlined text-title-md text-light-primary"
                            aria-hidden="true"
                          >
                            {loc.icon}
                          </span>
                          <h3 className="font-title text-title-md text-light-on-surface">
                            {loc.name}
                          </h3>
                          {loc.isCurrentGps && (
                            <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-md whitespace-nowrap">
                              目前所在
                            </span>
                          )}
                        </div>
                        <span
                          className={
                            done === total && total > 0
                              ? 'font-mono text-mono-sm text-light-secondary tabular-nums font-bold'
                              : 'font-mono text-mono-sm text-light-on-surface-variant tabular-nums'
                          }
                        >
                          {done}/{total}
                        </span>
                      </header>

                      <div className="flex items-center justify-between gap-gutter-sm">
                        <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                          {loc.items.length > 0
                            ? loc.items.map((i) => i.name).join('、')
                            : '尚未新增物品'}
                        </p>
                        <span className="font-label text-label-md text-light-on-secondary-container bg-light-secondary-container px-gutter-sm py-gutter-xs rounded-full whitespace-nowrap shrink-0">
                          {loc.trigger}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          /* Memos Tab Panel */
          <section aria-label="隨行備忘錄" className="flex flex-col gap-gutter-lg max-w-3xl w-full mx-auto">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  隨行備忘錄
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  可綁定地點，到達時一併提醒
                </p>
              </div>
              <button
                type="button"
                onClick={onNavigateAddMemo}
                className="inline-flex items-center gap-gutter-xs h-10 px-gutter-md rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  add
                </span>
                <span>新增備忘</span>
              </button>
            </div>

            {memos.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                <span className="material-symbols-outlined text-headline-lg text-light-outline" aria-hidden="true">
                  sticky_note_2
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  目前沒有備忘錄，點擊右上方「新增備忘」建立地點提醒。
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {memos.map((memo) => (
                  <article
                    key={memo.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-sm"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {memo.title}
                        </h3>
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md whitespace-nowrap shrink-0">
                          {memo.locationName === '不指定' ? '不指定地點' : memo.locationName}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {memo.body}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-gutter-sm border-t border-light-surface-container">
                      <span
                        className={
                          memo.tag === '重要'
                            ? 'font-label text-label-md text-light-primary'
                            : 'font-label text-label-md text-light-on-surface-variant'
                        }
                      >
                        {memo.tag}
                        {memo.syncOnArrival ? ' · 到達時同步通知' : ''}
                      </span>
                      <div className="flex items-center gap-gutter-sm">
                        <span className="font-mono text-mono-sm text-light-outline tabular-nums">
                          {memo.repeat}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDeleteMemo(memo.id)}
                          aria-label={`刪除備忘 ${memo.title}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-light-outline hover:text-light-error hover:bg-light-surface-container transition-colors duration-state-change"
                        >
                          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="主導覽列"
        className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-20 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant px-page-margin py-gutter-sm grid grid-cols-2 gap-gutter-sm"
      >
        <button
          id="nav-tab-locations"
          type="button"
          onClick={() => onTabChange('locations')}
          aria-current={activeTab === 'locations' ? 'page' : undefined}
          className={
            activeTab === 'locations'
              ? 'flex items-center justify-center gap-gutter-xs py-gutter-sm min-h-[42px] rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change'
              : 'flex items-center justify-center gap-gutter-xs py-gutter-sm min-h-[42px] rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change'
          }
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            location_on
          </span>
          <span>地點清單</span>
        </button>

        <button
          id="nav-tab-memos"
          type="button"
          onClick={() => onTabChange('memos')}
          aria-current={activeTab === 'memos' ? 'page' : undefined}
          className={
            activeTab === 'memos'
              ? 'flex items-center justify-center gap-gutter-xs py-gutter-sm min-h-[42px] rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change'
              : 'flex items-center justify-center gap-gutter-xs py-gutter-sm min-h-[42px] rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change'
          }
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            sticky_note_2
          </span>
          <span>備忘錄</span>
          <span className="px-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm tabular-nums">
            {memos.length}
          </span>
        </button>
      </nav>
    </div>
  );
};
