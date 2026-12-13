import { audioEngine } from '../../utils/audioEngine.js';

export default function Breadcrumbs({ activeTabObj, onGoHome }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <button
        type="button"
        className="bc-link"
        onClick={() => {
          audioEngine.click();
          onGoHome();
        }}
      >
        VK-1609-RIM // ДАТАПАД
      </button>
      <span className="bc-sep" aria-hidden="true">/</span>
      <span className="bc-current">{activeTabObj.label}</span>
    </nav>
  );
}
