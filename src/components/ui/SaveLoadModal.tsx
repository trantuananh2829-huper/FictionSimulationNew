import { useState } from 'react';
import { useGameStore } from '../../state/gameStore';
import type { SaveData } from '../../engine/types';
import Modal from './Modal';
import Button from './Button';
import { RARITY_COLORS } from '../../data/constants';

interface SaveLoadModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'save' | 'load';
}

function formatPlayTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}g ${m}p`;
  return `${m} phút`;
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function SaveFileIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-5 w-5 ${className}`}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  );
}

function TrashIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 ${className}`}
    >
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

function SaveCard({
  save,
  onLoad,
  onDelete,
  onOverwrite,
  isCurrentSlot,
  mode,
}: {
  save: SaveData;
  onLoad: () => void;
  onDelete: () => void;
  onOverwrite?: () => void;
  isCurrentSlot: boolean;
  mode: 'save' | 'load';
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const rarityStyle = RARITY_COLORS[save.power.rarity];

  return (
    <div className={`rounded-xl border p-4 transition-all duration-200 ${
      isCurrentSlot
        ? 'border-royal-gold/60 bg-royal-gold/5'
        : 'border-white/10 bg-midnight-purple/30 hover:border-white/20'
    }`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-deep-indigo flex items-center justify-center text-xl flex-shrink-0 text-royal-gold">
          <SaveFileIcon />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-starlight font-semibold text-sm truncate">{save.name}</span>
            {isCurrentSlot && (
              <span className="text-[10px] bg-royal-gold/20 text-royal-gold px-1.5 py-0.5 rounded-full font-medium flex-shrink-0">
                Hiện tại
              </span>
            )}
          </div>
          <p className="text-mist/70 text-xs mb-1">
            {save.world.name} · Chương {save.currentChapter}
          </p>
          <div className="flex items-center gap-3 text-xs">
            <span className={`font-medium ${rarityStyle.text}`}>
              [{rarityStyle.label}] {save.power.name}
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-mist/50">
            <span>️ {save.stats.hp}/{save.stats.maxHp}</span>
            <span> {save.stats.chiLuc}</span>
            <span> {save.stats.canhGioi}</span>
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-mist/40">
            <span> {formatDate(save.lastSaved)}</span>
            <span>⏱ {formatPlayTime(save.playTime)}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-3">
        {mode === 'load' ? (
          <button
            onClick={onLoad}
            className="flex-1 py-1.5 rounded-lg bg-royal-gold/10 hover:bg-royal-gold/20 text-royal-gold text-xs font-medium transition-colors flex items-center justify-center gap-2"
          >
            <SaveFileIcon className="text-royal-gold" />
            Tải
          </button>
        ) : (
          <button
            onClick={onOverwrite}
            className="flex-1 py-1.5 rounded-lg bg-royal-gold/10 hover:bg-royal-gold/20 text-royal-gold text-xs font-medium transition-colors flex items-center justify-center gap-2"
          >
            <SaveFileIcon className="text-royal-gold" />
            Ghi đè
          </button>
        )}

        {confirmDelete ? (
          <>
            <button
              onClick={onDelete}
              className="px-3 py-1.5 rounded-lg bg-hp-red/20 hover:bg-hp-red/30 text-hp-red text-xs font-medium transition-colors flex items-center gap-2"
            >
              <TrashIcon className="text-hp-red" />
              Xác nhận xóa
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-mist text-xs transition-colors"
            >
              Hủy
            </button>
          </>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-hp-red/20 hover:text-hp-red text-mist/60 text-xs transition-colors flex items-center gap-2"
          >
            <TrashIcon className="text-mist/60" />
            Xóa
          </button>
        )}
      </div>
    </div>
  );
}

export default function SaveLoadModal({ isOpen, onClose, mode }: SaveLoadModalProps) {
  const { saves, currentSaveId, saveGame, loadGame, deleteSave, selectedWorld, currentChapter, sessionStartTime } = useGameStore();
  const [saveName, setSaveName] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleNewSave = () => {
    const name = saveName.trim() || `${selectedWorld?.name ?? 'Save'} — Chương ${currentChapter}`;
    saveGame(name);
    setSaveName('');
    showToast(' Đã lưu thành công!');
  };

  const handleOverwrite = (saveId: string) => {
    // Temporarily set currentSaveId via a trick: load metadata then save
    const save = saves.find((s) => s.id === saveId);
    if (!save) return;
    // We write directly with that slot's id by calling saveGame after patching currentSaveId
    useGameStore.setState({ currentSaveId: saveId });
    saveGame(save.name);
    showToast(' Đã ghi đè lưu trình!');
  };

  const handleLoad = (saveId: string) => {
    loadGame(saveId);
    onClose();
  };

  const handleDelete = (saveId: string) => {
    deleteSave(saveId);
    showToast(' Đã xóa lưu trình.');
  };

  const sessionElapsed = Math.floor((Date.now() - sessionStartTime) / 1000);
  const currentSavePlayTime = saves.find(s => s.id === currentSaveId)?.playTime ?? 0;
  const totalPlayTime = currentSavePlayTime + sessionElapsed;

  const sorted = [...saves].sort((a, b) => b.lastSaved - a.lastSaved);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'save' ? ' Lưu Trình' : ' Tải Trình'}
    >
      {/* Toast */}
      {toast && (
        <div className="mb-4 py-2 px-4 rounded-lg bg-deep-indigo border border-white/10 text-starlight text-sm text-center animate-slide-up">
          {toast}
        </div>
      )}

      {/* New save (save mode only) */}
      {mode === 'save' && (
        <div className="mb-5 p-4 rounded-xl bg-deep-indigo/50 border border-white/10">
          <p className="text-mist text-xs mb-2 font-medium">TẠO LƯU TRÌNH MỚI</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleNewSave()}
              placeholder={`${selectedWorld?.name ?? 'Save'} — Chương ${currentChapter}`}
              className="flex-1 bg-midnight-purple/60 border border-white/10 rounded-lg px-3 py-2 text-starlight placeholder-mist/30 focus:outline-none focus:border-royal-gold transition-colors text-sm"
            />
            <Button onClick={handleNewSave} disabled={saves.length >= 5 && !currentSaveId}>
              Lưu
            </Button>
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-mist/40">
            <span>Slot đã dùng: {saves.length}/5</span>
            <span>⏱ Thời gian chơi: {formatPlayTime(totalPlayTime)}</span>
          </div>
        </div>
      )}

      {/* Save list */}
      {sorted.length === 0 ? (
        <div className="text-center py-8 text-mist/50 text-sm">
          {mode === 'load' ? 'Chưa có lưu trình nào.' : 'Chưa có lưu trình cũ để ghi đè.'}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {mode === 'save' && (
            <p className="text-mist/50 text-xs">— GHI ĐÈ LƯU TRÌNH CŨ —</p>
          )}
          {sorted.map((save) => (
            <SaveCard
              key={save.id}
              save={save}
              mode={mode}
              isCurrentSlot={save.id === currentSaveId}
              onLoad={() => handleLoad(save.id)}
              onDelete={() => handleDelete(save.id)}
              onOverwrite={() => handleOverwrite(save.id)}
            />
          ))}
        </div>
      )}
    </Modal>
  );
}
