import { useState } from 'react';
import { useGameStore } from '../../state/gameStore';
import type { StatAllocation } from '../../engine/types';

const TOTAL_POINTS = 20;

interface StatConfig {
  key: keyof StatAllocation;
  label: string;
  icon: string;
  description: string;
  color: string;
}

const STAT_CONFIGS: StatConfig[] = [
  { key: 'sucManh',   label: 'Sức Mạnh',   icon: '', description: 'Tăng Chiến Lực và HP tối đa (+50 CL, +500 HP mỗi điểm)',     color: 'bg-hp-red' },
  { key: 'nangLuong', label: 'Năng Lượng',  icon: '', description: 'Chakra / Mana / Lời Nguyền — tăng sức mạnh phép thuật và năng lực đặc biệt (+40 CL, +bội lực kỹ năng mỗi điểm)', color: 'bg-buff-blue' },
  { key: 'tocDo',     label: 'Tốc Độ',     icon: '', description: 'Tốc độ phản ứng và né tránh — tăng tỉ lệ đánh trúng và tránh né (+dodge rate mỗi điểm)',         color: 'bg-stamina-lime' },
  { key: 'phongThu',  label: 'Phòng Thủ',  icon: '', description: 'Giảm sát thương nhận vào, tăng HP tối đa (+800 HP mỗi điểm)',  color: 'bg-mental-cyan' },
  { key: 'tinhThan',  label: 'Tinh Thần',  icon: '', description: 'Ý chí và kiểm soát tinh thần — tăng Tinh Thần và Tuổi Thọ (+5 TT, +5 Tuổi Thọ mỗi điểm)',  color: 'bg-power-orange' },
];

function calcPreviewStats(alloc: StatAllocation) {
  return {
    chiLuc: 150 + alloc.sucManh * 50 + alloc.nangLuong * 40,
    hp: 1000 + alloc.sucManh * 500 + alloc.phongThu * 800,
    tinhThan: Math.min(100, 60 + alloc.tinhThan * 5),
    tuoiTho: Math.min(200, 100 + alloc.tinhThan * 5),
    theLuc: Math.min(100, 60 + alloc.tocDo * 4),
  };
}

export default function CharacterCreateScreen() {
  const { setPlayerName, setCustomBuild, updateStats, setScreen } = useGameStore();

  const [name, setName] = useState('');
  const [alloc, setAlloc] = useState<StatAllocation>({
    sucManh: 4, nangLuong: 4, tocDo: 4, phongThu: 4, tinhThan: 4,
  });

  const usedPoints = Object.values(alloc).reduce((a, b) => a + b, 0);
  const remaining = TOTAL_POINTS - usedPoints;

  const adjust = (key: keyof StatAllocation, delta: number) => {
    const next = alloc[key] + delta;
    if (next < 0) return;
    if (delta > 0 && remaining <= 0) return;
    setAlloc((prev) => ({ ...prev, [key]: next }));
  };

  const preview = calcPreviewStats(alloc);

  const handleConfirm = () => {
    const finalName = name.trim() || 'Loki';
    setPlayerName(finalName);
    setCustomBuild(alloc);
    updateStats({
      chiLuc: preview.chiLuc,
      hp: preview.hp,
      maxHp: preview.hp,
      tuoiTho: preview.tuoiTho,
      tinhThan: preview.tinhThan,
      theLuc: preview.theLuc,
      canhGioi: 'Tân Thủ',
      sucManh: alloc.sucManh,
      nangLuong: alloc.nangLuong,
      tocDo: alloc.tocDo,
      phongThu: alloc.phongThu,
    });
    setScreen('starting-options');
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => setScreen('character-select')}
          className="text-mist hover:text-starlight transition-colors mb-4 flex items-center gap-1 text-sm"
        >
          ← Quay lại
        </button>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-starlight mb-1">
          Tạo Nhân Vật
        </h1>
        <p className="text-mist mb-8">Phân bổ <span className="text-royal-gold font-semibold">{TOTAL_POINTS} điểm</span> vào các chỉ số.</p>

        {/* Name */}
        <div className="mb-8">
          <label className="block text-mist text-sm font-medium mb-2">Tên Nhân Vật</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Loki (mặc định)"
            maxLength={20}
            className="w-full bg-midnight-purple/50 border border-white/10 rounded-xl px-4 py-3 text-starlight placeholder-mist/30 focus:outline-none focus:border-royal-gold transition-colors text-sm"
          />
        </div>

        {/* Points remaining */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-mist text-sm font-medium">Phân Bổ Điểm Chỉ Số</p>
          <div className={`px-3 py-1 rounded-full text-sm font-mono font-bold ${
            remaining === 0 ? 'bg-royal-gold/20 text-royal-gold' : 'bg-deep-indigo text-starlight'
          }`}>
            {remaining > 0 ? `Còn ${remaining} điểm` : ' Đã phân bổ hết'}
          </div>
        </div>

        {/* Stat sliders */}
        <div className="flex flex-col gap-3 mb-8">
          {STAT_CONFIGS.map(({ key, label, icon, description, color }) => (
            <div key={key} className="p-4 rounded-xl bg-midnight-purple/40 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{icon}</span>
                  <div>
                    <p className="text-starlight text-sm font-semibold">{label}</p>
                    <p className="text-mist/50 text-xs">{description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => adjust(key, -1)}
                    disabled={alloc[key] <= 0}
                    className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-starlight flex items-center justify-center text-sm transition-colors"
                  >
                    −
                  </button>
                  <span className="text-royal-gold font-mono font-bold w-6 text-center">{alloc[key]}</span>
                  <button
                    onClick={() => adjust(key, 1)}
                    disabled={remaining <= 0}
                    className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-starlight flex items-center justify-center text-sm transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
              {/* Bar */}
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${color}`}
                  style={{ width: `${(alloc[key] / TOTAL_POINTS) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Preview stats */}
        <div className="mb-8 p-4 rounded-xl bg-deep-indigo/50 border border-white/10">
          <p className="text-mist text-xs font-medium uppercase tracking-wider mb-3">Chỉ Số Khởi Đầu</p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-mist/70">Chiến Lực</span>
              <span className="text-power-orange font-mono font-bold">{preview.chiLuc}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-mist/70">HP Tối Đa</span>
              <span className="text-hp-green font-mono font-bold">{preview.hp.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-mist/70">Tinh Thần</span>
              <span className="text-mental-cyan font-mono font-bold">{preview.tinhThan}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-mist/70">Tuổi Thọ</span>
              <span className="text-royal-gold font-mono font-bold">{preview.tuoiTho} năm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-mist/70">Thể Lực</span>
              <span className="text-stamina-lime font-mono font-bold">{preview.theLuc}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-mist/70">Cảnh Giới</span>
              <span className="text-mist font-mono">Tân Thủ</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full py-3 rounded-xl bg-royal-gold text-void-black font-heading font-bold text-lg hover:bg-royal-gold/90 active:scale-[0.98] transition-all"
        >
          Tiếp Tục →
        </button>
      </div>
    </div>
  );
}
