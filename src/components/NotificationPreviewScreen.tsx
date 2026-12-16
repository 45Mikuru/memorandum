import React, { useState } from 'react';
import { LocationItem, MemoEntry } from '../types';

interface NotificationPreviewScreenProps {
  locations: LocationItem[];
  memos: MemoEntry[];
  onBack: () => void;
  onToggleItem: (locationId: string, itemId: string) => void;
  onMarkAllChecked: (locationId: string) => void;
}

type PreviewMode = 'arrival' | 'departure';

export const NotificationPreviewScreen: React.FC<NotificationPreviewScreenProps> = ({
  locations,
  memos,
  onBack,
  onToggleItem,
  onMarkAllChecked,
}) => {
  const [mode, setMode] = useState<PreviewMode>('arrival');
  const [snoozed, setSnoozed] = useState(false);
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [cameraHint, setCameraHint] = useState(false);

  const arrivalLoc =
    locations.find((l) => l.id === 'school') ??
    locations.find((l) => l.trigger === '到達提醒') ??
    locations[0];

  const departureLoc =
    locations.find((l) => l.id === 'gym') ??
    locations.find((l) => l.trigger === '出門前提醒') ??
    locations[1] ??
    locations[0];

  const currentLoc = mode === 'arrival' ? arrivalLoc : departureLoc;
  const linkedMemo = memos.find(
    (m) => m.locationName === currentLoc.name && m.syncOnArrival
  );

  const clock = mode === 'arrival' ? '08:25' : '18:40';
  const timeMeta =
    mode === 'arrival'
      ? `剛剛 · GPS ${currentLoc.distance}`
      : `出門前提醒 · ${currentLoc.distance}`;
  const headline =
    mode === 'arrival'
      ? `已抵達「${currentLoc.name}」`
      : `準備前往「${currentLoc.name}」`;

  const doneCount = currentLoc.items.filter((i) => i.checked).length;
  const totalCount = currentLoc.items.length;
  const remainingCount = totalCount - doneCount;

  const handleModeSwitch = (nextMode: PreviewMode) => {
    setMode(nextMode);
    setSnoozed(false);
  };

  return (
    <div className="min-h-screen w-full bg-dark-surface text-dark-on-surface font-body flex flex-col items-center justify-center lg:py-gutter-xl">
      <div className="min-h-screen lg:min-h-[820px] w-full max-w-md bg-dark-surface lg:bg-dark-surface-container-lowest lg:border lg:border-dark-outline-variant lg:rounded-[28px] flex flex-col justify-between px-page-margin py-gutter-lg gap-gutter-xl relative overflow-hidden">
        {flashlightOn && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-dark-primary/15 to-transparent"
          />
        )}

        {/* Top Preview Mode Switcher + Lock Screen Clock */}
        <div className="flex flex-col gap-gutter-xl relative z-10">
          <div className="flex items-center justify-between gap-gutter-sm bg-dark-surface-container-low border border-dark-outline-variant rounded-full p-gutter-xs">
            <button
              id="mode-arrival-btn"
              type="button"
              onClick={() => handleModeSwitch('arrival')}
              aria-pressed={mode === 'arrival'}
              className={
                mode === 'arrival'
                  ? 'flex-1 py-gutter-xs px-gutter-sm min-h-[36px] rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md text-center whitespace-nowrap transition-colors duration-state-change'
                  : 'flex-1 py-gutter-xs px-gutter-sm min-h-[36px] rounded-full text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-md text-center whitespace-nowrap transition-colors duration-state-change'
              }
            >
              到達提醒（{arrivalLoc.name}）
            </button>
            <button
              id="mode-departure-btn"
              type="button"
              onClick={() => handleModeSwitch('departure')}
              aria-pressed={mode === 'departure'}
              className={
                mode === 'departure'
                  ? 'flex-1 py-gutter-xs px-gutter-sm min-h-[36px] rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md text-center whitespace-nowrap transition-colors duration-state-change'
                  : 'flex-1 py-gutter-xs px-gutter-sm min-h-[36px] rounded-full text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-md text-center whitespace-nowrap transition-colors duration-state-change'
              }
            >
              出門前提醒（{departureLoc.name}）
            </button>
          </div>

          {/* Lock Screen Date & Time */}
          <header className="flex flex-col items-center gap-gutter-xs pt-gutter-sm">
            <div className="flex items-center gap-gutter-xs text-dark-on-surface-variant">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                lock
              </span>
              <span className="font-label text-label-md">12 月 9 日 星期三</span>
            </div>
            <time
              id="lock-clock"
              className="font-display text-display-lg text-dark-on-surface tabular-nums"
            >
              {clock}
            </time>
          </header>

          {/* Main CarryOn Notification Card */}
          <main aria-label="地點提醒通知預覽">
            <article className="bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              {/* Notification App Header */}
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <div className="w-7 h-7 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      luggage
                    </span>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface">
                    隨行清單
                  </span>
                </div>
                <span
                  id="notif-time-meta"
                  className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                >
                  {timeMeta}
                </span>
              </div>

              {/* Notification Headline */}
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h1
                    id="notif-title"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    {headline}
                  </h1>
                  <span
                    id="notif-count-pill"
                    className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm tabular-nums whitespace-nowrap shrink-0"
                  >
                    {doneCount}/{totalCount} 已備妥
                  </span>
                </div>
                <p id="notif-subtitle" className="font-body text-body-sm text-light-on-surface-variant">
                  {remainingCount === 0
                    ? '太棒了！這個地點需要的物品已全部帶齊。'
                    : `請確認以下物品是否都已帶齊，還有 ${remainingCount} 項未確認：`}
                </p>
              </div>

              {/* Interactive Checklist inside Notification */}
              <div id="notif-checklist" className="flex flex-col gap-gutter-sm">
                {currentLoc.items.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm min-h-[42px] rounded-sm bg-light-surface-container-low hover:bg-light-surface-container cursor-pointer select-none transition-colors duration-state-change"
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => onToggleItem(currentLoc.id, item.id)}
                        className="w-4 h-4 rounded-sm border-light-outline text-light-secondary focus:ring-light-secondary cursor-pointer shrink-0"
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
                    </div>

                    <span
                      className={
                        item.checked
                          ? 'font-label text-label-md text-light-secondary whitespace-nowrap shrink-0'
                          : 'font-label text-label-md text-light-on-surface-variant whitespace-nowrap shrink-0'
                      }
                    >
                      {item.checked ? '已帶' : '未確認'}
                    </span>
                  </label>
                ))}
              </div>

              {/* Linked Memo Callout */}
              {linkedMemo && (
                <div
                  id="notif-memo-box"
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md flex items-start gap-gutter-sm"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    sticky_note_2
                  </span>
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <span
                      id="notif-memo-title"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      同步備忘：{linkedMemo.title}
                    </span>
                    <p
                      id="notif-memo-body"
                      className="font-body text-body-sm text-light-on-surface-variant"
                    >
                      {linkedMemo.body}
                    </p>
                  </div>
                </div>
              )}

              {/* Quick Notification Actions */}
              <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
                <button
                  id="snooze-btn"
                  type="button"
                  onClick={() => setSnoozed(true)}
                  className="py-gutter-sm px-gutter-md min-h-[40px] rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md text-center whitespace-nowrap transition-colors duration-state-change"
                >
                  延後 10 分鐘
                </button>
                <button
                  id="mark-all-btn"
                  type="button"
                  onClick={() => onMarkAllChecked(currentLoc.id)}
                  className="py-gutter-sm px-gutter-md min-h-[40px] rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-md text-center whitespace-nowrap transition-colors duration-state-change"
                >
                  全部已帶齊
                </button>
              </div>
            </article>
          </main>
        </div>

        {/* Bottom Lock Screen Controls */}
        <footer className="flex flex-col items-center gap-gutter-md pb-gutter-sm relative z-10">
          <div className="w-full flex items-center justify-between px-gutter-md">
            <button
              type="button"
              onClick={() => setFlashlightOn((v) => !v)}
              aria-label="手電筒"
              aria-pressed={flashlightOn}
              className={
                flashlightOn
                  ? 'w-11 h-11 rounded-full bg-dark-primary text-dark-on-primary flex items-center justify-center transition-colors duration-state-change'
                  : 'w-11 h-11 rounded-full bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-container-highest flex items-center justify-center transition-colors duration-state-change'
              }
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                flashlight_on
              </span>
            </button>

            <button
              id="lock-hint-text"
              type="button"
              onClick={onBack}
              className="font-label text-label-md text-dark-on-surface-variant hover:text-dark-on-surface underline px-gutter-sm py-gutter-xs whitespace-nowrap"
            >
              {snoozed
                ? '已延後，10 分鐘後再次提醒 · 返回'
                : cameraHint
                ? '鎖定畫面預覽中 · 開啟隨行清單'
                : '開啟隨行清單'}
            </button>

            <button
              type="button"
              onClick={() => {
                setCameraHint(true);
                window.setTimeout(() => setCameraHint(false), 1800);
              }}
              aria-label="相機"
              className="w-11 h-11 rounded-full bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-container-highest flex items-center justify-center transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_camera
              </span>
            </button>
          </div>
          <div className="w-32 h-1 rounded-full bg-dark-on-surface-variant" />
        </footer>
      </div>
    </div>
  );
};
