import { useState, useCallback } from 'react';
import { AddLocationScreen } from './components/AddLocationScreen';
import { AddMemoScreen } from './components/AddMemoScreen';
import { NotificationPreviewScreen } from './components/NotificationPreviewScreen';
import { OverviewScreen } from './components/OverviewScreen';
import { AddLocationPayload, AddMemoPayload, useCarryOnStore } from './hooks/useCarryOnStore';
import { AppScreen, OverviewTab } from './types';

export default function App() {
  const {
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
  } = useCarryOnStore();

  const [screen, setScreen] = useState<AppScreen>('overview');
  const [overviewTab, setOverviewTab] = useState<OverviewTab>('locations');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2200);
  }, []);

  const handleSaveLocation = (payload: AddLocationPayload) => {
    addLocation(payload);
    setOverviewTab('locations');
    setScreen('overview');
    showToast('已儲存地點與攜帶清單');
  };

  const handleSaveMemo = (payload: AddMemoPayload) => {
    addMemo(payload);
    setOverviewTab('memos');
    setScreen('overview');
    showToast('已儲存備忘錄');
  };

  return (
    <>
      {screen === 'overview' && (
        <OverviewScreen
          locations={locations}
          memos={memos}
          activeLocation={activeLocation}
          activeLocationId={activeLocationId}
          activeTab={overviewTab}
          gpsStatusText={gpsStatusText}
          onTabChange={setOverviewTab}
          onSelectLocation={setActiveLocationId}
          onToggleItem={toggleItem}
          onAddItem={addItemToLocation}
          onRemoveItem={removeItemFromLocation}
          onCycleTrigger={cycleLocationTrigger}
          onRefreshGps={refreshGpsLocation}
          onNavigateAddLocation={() => setScreen('add-location')}
          onNavigateAddMemo={() => setScreen('add-memo')}
          onNavigateNotificationPreview={() => setScreen('notification-preview')}
          onDeleteMemo={deleteMemo}
        />
      )}

      {screen === 'add-location' && (
        <AddLocationScreen
          onBack={() => setScreen('overview')}
          onSaveLocation={handleSaveLocation}
        />
      )}

      {screen === 'add-memo' && (
        <AddMemoScreen
          locations={locations}
          onBack={() => {
            setOverviewTab('memos');
            setScreen('overview');
          }}
          onSaveMemo={handleSaveMemo}
        />
      )}

      {screen === 'notification-preview' && (
        <NotificationPreviewScreen
          locations={locations}
          memos={memos}
          onBack={() => setScreen('overview')}
          onToggleItem={toggleItem}
          onMarkAllChecked={markAllItemsChecked}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap shadow-md"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
