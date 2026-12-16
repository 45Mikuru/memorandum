import React, { useState } from 'react';
import { MEMO_TAG_OPTIONS } from '../data/initialData';
import { AddMemoPayload } from '../hooks/useCarryOnStore';
import { LocationItem, MemoRepeat, MemoTag } from '../types';

interface AddMemoScreenProps {
  locations: LocationItem[];
  onBack: () => void;
  onSaveMemo: (payload: AddMemoPayload) => void;
}

const REPEAT_OPTIONS: MemoRepeat[] = ['僅本次', '每次到達'];

export const AddMemoScreen: React.FC<AddMemoScreenProps> = ({
  locations,
  onBack,
  onSaveMemo,
}) => {
  const [selectedLoc, setSelectedLoc] = useState<string>(
    locations[0]?.name ?? '學校'
  );
  const [title, setTitle] = useState('期中實驗報告與還書');
  const [body, setBody] = useState(
    '下午兩點前要交實驗報告給助教，離開前順便去總圖還兩本書。'
  );
  const [selectedTag, setSelectedTag] = useState<MemoTag>('重要');
  const [syncOnArrival, setSyncOnArrival] = useState(true);
  const [repeat, setRepeat] = useState<MemoRepeat>('僅本次');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const charCount = body.trim().length;

  const handleSave = () => {
    if (!title.trim()) {
      setErrorMsg('請輸入備忘標題');
      return;
    }
    setErrorMsg(null);
    onSaveMemo({
      locationName: selectedLoc,
      title: title.trim(),
      body: body.trim(),
      tag: selectedTag,
      syncOnArrival,
      repeat,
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
              新增備忘錄
            </h1>
          </div>

          <button
            id="save-memo-btn"
            type="button"
            onClick={handleSave}
            className="inline-flex items-center justify-center h-10 px-gutter-lg rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg whitespace-nowrap">儲存備忘</span>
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

        {/* Section 1: Linked Location */}
        <section
          aria-label="關聯地點"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface">關聯地點</h2>
            <span className="font-label text-label-md text-light-on-surface-variant">
              到達時可同步提醒
            </span>
          </div>

          <div id="location-chips-row" className="flex items-center gap-gutter-sm flex-wrap">
            {locations.map((loc) => {
              const active = selectedLoc === loc.name;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedLoc(loc.name)}
                  aria-pressed={active}
                  className={
                    active
                      ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-primary text-light-on-primary transition-colors duration-state-change'
                      : 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change'
                  }
                >
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    {loc.icon}
                  </span>
                  <span className="font-label text-label-md whitespace-nowrap">{loc.name}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSelectedLoc('不指定')}
              aria-pressed={selectedLoc === '不指定'}
              className={
                selectedLoc === '不指定'
                  ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-primary text-light-on-primary transition-colors duration-state-change'
                  : 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change'
              }
            >
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                notes
              </span>
              <span className="font-label text-label-md whitespace-nowrap">不指定地點</span>
            </button>
          </div>
        </section>

        {/* Section 2: Memo Title & Body */}
        <section
          aria-label="備忘錄內容"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="memo-title-input"
              className="font-label text-label-md text-light-on-surface-variant"
            >
              備忘標題
            </label>
            <input
              id="memo-title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="輸入備忘錄標題（如：記得帶傘、繳交作業）"
              className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-title text-title-md px-gutter-md py-gutter-sm placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <label
                htmlFor="memo-body-input"
                className="font-label text-label-md text-light-on-surface-variant"
              >
                詳細內容
              </label>
              <span
                id="char-count-text"
                className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
              >
                {charCount} 字
              </span>
            </div>
            <textarea
              id="memo-body-input"
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="寫下到這個地點時需要特別注意或順便處理的事情..."
              className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none resize-none"
            />
          </div>

          {/* Tag Chips */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              分類標籤
            </span>
            <div id="tag-chips-row" className="flex items-center gap-gutter-xs flex-wrap">
              {MEMO_TAG_OPTIONS.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'px-gutter-md py-gutter-xs min-h-[34px] rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary font-label text-label-md whitespace-nowrap transition-colors duration-state-change'
                        : 'px-gutter-md py-gutter-xs min-h-[34px] rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md whitespace-nowrap transition-colors duration-state-change'
                    }
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Reminder Options */}
        <section
          aria-label="備忘提醒方式"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">
                到達地點時同步通知
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {selectedLoc === '不指定'
                  ? '獨立顯示於隨行備忘錄中，不綁定特定 GPS 地點'
                  : `GPS 偵測抵達「${selectedLoc}」時一併顯示這則備忘`}
              </p>
            </div>
            <label className="inline-flex items-center cursor-pointer shrink-0">
              <input
                id="gps-sync-toggle"
                type="checkbox"
                checked={syncOnArrival}
                onChange={(e) => setSyncOnArrival(e.target.checked)}
                className="sr-only peer"
              />
              <span className="w-11 h-6 bg-light-surface-container-high rounded-full relative peer-checked:bg-light-secondary transition-colors duration-state-change after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:rounded-full after:bg-light-surface-container-lowest peer-checked:after:translate-x-5 after:transition-transform" />
            </label>
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant">
              提醒週期
            </span>
            <div id="repeat-chips-row" className="flex items-center gap-gutter-xs">
              {REPEAT_OPTIONS.map((opt) => {
                const active = repeat === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setRepeat(opt)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'px-gutter-md py-gutter-xs min-h-[34px] rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap transition-colors duration-state-change'
                        : 'px-gutter-md py-gutter-xs min-h-[34px] rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md whitespace-nowrap transition-colors duration-state-change'
                    }
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
