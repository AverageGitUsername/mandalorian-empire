import { useCallback, useEffect, useState } from 'react';
import { BLACKBOX_FILES } from './data/blackbox.js';
import { TABS } from './data/navigation.js';
import { audioEngine } from './utils/audioEngine.js';
import BootScreen from './components/layout/BootScreen.jsx';
import Breadcrumbs from './components/layout/Breadcrumbs.jsx';
import ChassisRails from './components/layout/ChassisRails.jsx';
import FullSheetDialog from './components/layout/FullSheetDialog.jsx';
import HotkeysDialog from './components/layout/HotkeysDialog.jsx';
import LegalDialog from './components/layout/LegalDialog.jsx';
import TopDeck from './components/layout/TopDeck.jsx';
import ProfileSection from './components/profile/ProfileSection.jsx';
import DossierSection from './components/dossier/DossierSection.jsx';
import ArmorySection from './components/armory/ArmorySection.jsx';
import OperationsSection from './components/operations/OperationsSection.jsx';
import ContactsSection from './components/contacts/ContactsSection.jsx';
import HoloEmblemBg from './components/layout/HoloEmblemBg.jsx';
import ShipSection from './components/ship/ShipSection.jsx';
import BlackboxSection from './components/blackbox/BlackboxSection.jsx';
import CommlinkSection from './components/commlink/CommlinkSection.jsx';

const BOOT_SESSION_KEY = 'kodashi_boot_done';

export default function App() {
  const [bootOpen, setBootOpen] = useState(() => {
    try {
      return sessionStorage.getItem(BOOT_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [isReboot, setIsReboot] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [hotkeysOpen, setHotkeysOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [decryptedIds, setDecryptedIds] = useState(() => new Set());
  const [loadedSections, setLoadedSections] = useState(() => new Set());
  // 'locked' | 'breaching' | 'unlocked' | 'wiped'
  const [blackboxAuth, setBlackboxAuth] = useState('locked');

  const markSectionLoaded = useCallback(sectionId => {
    setLoadedSections(prev => {
      if (prev.has(sectionId)) return prev;
      const next = new Set(prev);
      next.add(sectionId);
      return next;
    });
  }, []);

  const handleSelectTab = useCallback(tabId => {
    if (blackboxAuth === 'wiped') {
      audioEngine.alertPulse();
      return;
    }
    if (tabId === 'blackbox' && blackboxAuth === 'locked') {
      setBlackboxAuth('breaching');
      audioEngine.alertPulse();
    } else if (activeTab !== tabId) {
      audioEngine.tabSwitch();
    }
    setActiveTab(tabId);
  }, [activeTab, blackboxAuth]);

  const handleUnlockBoot = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_SESSION_KEY, '1');
    } catch {}
    setBootOpen(false);
  }, []);

  const handleReboot = useCallback(() => {
    try {
      sessionStorage.removeItem(BOOT_SESSION_KEY);
    } catch {}
    audioEngine.stopAmbient();
    setIsReboot(true);
    setLoadedSections(new Set());
    setDecryptedIds(new Set());
    setBlackboxAuth('locked');
    setActiveTab('profile');
    setBootOpen(true);
  }, []);

  // Ensure ambient audio resumes after a page refresh when BootScreen was already unlocked in sessionStorage
  useEffect(() => {
    if (bootOpen) return undefined;
    const resumeOnGesture = () => {
      audioEngine.startAmbient();
      window.removeEventListener('pointerdown', resumeOnGesture);
      window.removeEventListener('keydown', resumeOnGesture);
    };
    window.addEventListener('pointerdown', resumeOnGesture, { once: true });
    window.addEventListener('keydown', resumeOnGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', resumeOnGesture);
      window.removeEventListener('keydown', resumeOnGesture);
    };
  }, [bootOpen]);

  const handleToggleDecrypt = useCallback(fileId => {
    setDecryptedIds(prev => {
      const next = new Set(prev);
      if (next.has(fileId)) next.delete(fileId);
      else next.add(fileId);
      return next;
    });
  }, []);

  // Global Hotkeys (1-8, M, ?, F1)
  useEffect(() => {
    const onKeyDown = event => {
      if (bootOpen) return;
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target?.isContentEditable) {
        return;
      }

      if (event.key >= '1' && event.key <= '8' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        if (blackboxAuth === 'wiped') {
          event.preventDefault();
          audioEngine.alertPulse();
          return;
        }
        const tab = TABS[Number(event.key) - 1];
        if (tab) {
          event.preventDefault();
          handleSelectTab(tab.id);
        }
        return;
      }

      const lower = event.key.toLowerCase();
      if (lower === 'm' || lower === 'ь') {
        event.preventDefault();
        audioEngine.toggleMute();
      } else if (event.key === '?' || event.key === 'F1' || (event.shiftKey && event.key === '/')) {
        event.preventDefault();
        audioEngine.click();
        setHotkeysOpen(o => !o);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bootOpen, blackboxAuth, handleSelectTab]);

  const activeTabObj = TABS.find(t => t.id === activeTab) || TABS[0];

  return (
    <>
      <BootScreen open={bootOpen} isReboot={isReboot} onUnlock={handleUnlockBoot} />
      <ChassisRails />
      <HoloEmblemBg />

      <TopDeck
        activeTab={activeTab}
        blackboxAuth={blackboxAuth}
        onSelectTab={handleSelectTab}
        onOpenHotkeys={() => setHotkeysOpen(true)}
        onOpenFullSheet={() => setSheetOpen(true)}
        onReboot={handleReboot}
      />

      <main className="content">
        <div className="content-inner">
          <Breadcrumbs
            activeTabObj={activeTabObj}
            onGoHome={() => handleSelectTab('profile')}
          />

          <div className="tab-panel" key={activeTab}>
            {activeTab === 'profile' && (
              <ProfileSection
                active={activeTab === 'profile' && !bootOpen}
                decryptedCount={decryptedIds.size}
                totalBlackbox={BLACKBOX_FILES.length}
              />
            )}
            {activeTab === 'dossier' && (
              <DossierSection
                isLoaded={loadedSections.has('dossier')}
                onLoaded={() => markSectionLoaded('dossier')}
              />
            )}
            {activeTab === 'armory' && (
              <ArmorySection
                isLoaded={loadedSections.has('armory')}
                onLoaded={() => markSectionLoaded('armory')}
              />
            )}
            {activeTab === 'operations' && (
              <OperationsSection
                isLoaded={loadedSections.has('operations')}
                onLoaded={() => markSectionLoaded('operations')}
              />
            )}
            {activeTab === 'contacts' && (
              <ContactsSection
                isLoaded={loadedSections.has('contacts')}
                onLoaded={() => markSectionLoaded('contacts')}
              />
            )}
            {activeTab === 'ship' && (
              <ShipSection
                isLoaded={loadedSections.has('ship')}
                onLoaded={() => markSectionLoaded('ship')}
              />
            )}
            {activeTab === 'blackbox' && (
              <BlackboxSection
                blackboxAuth={blackboxAuth}
                onAuthSuccess={() => setBlackboxAuth('unlocked')}
                onAuthWiped={() => setBlackboxAuth('wiped')}
                decryptedIds={decryptedIds}
                onToggleDecrypt={handleToggleDecrypt}
              />
            )}
            {activeTab === 'commlink' && (
              <CommlinkSection active={activeTab === 'commlink' && !bootOpen} />
            )}
          </div>
        </div>
      </main>

      <footer className="legal-dock" aria-label="Правовая информация и источники">
        <button
          type="button"
          className="legal-dock-btn"
          onClick={() => {
            audioEngine.click();
            setLegalOpen(true);
          }}
        >
          [ © LEGAL // CREDITS ]
        </button>
      </footer>

      <HotkeysDialog open={hotkeysOpen} onClose={() => setHotkeysOpen(false)} />
      <FullSheetDialog open={sheetOpen} onClose={() => setSheetOpen(false)} />
      <LegalDialog open={legalOpen} onClose={() => setLegalOpen(false)} />
    </>
  );
}
