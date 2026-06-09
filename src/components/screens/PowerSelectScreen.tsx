import { useState, useEffect } from 'react';
import { useGameStore } from '../../state/gameStore';
import { callOpenRouter, parseAIResponse } from '../../engine/openrouter';
import { buildPowerSelectionPrompt } from '../../engine/prompts';
import type { Power } from '../../engine/types';
import PowerCard from '../power-select/PowerCard';
import Button from '../ui/Button';

const FALLBACK_POWERS: Power[] = [
  { id: 'power-1', name: 'Lời Nguyền Phẫn Nộ', description: 'Biến cảm xúc tiêu cực thành sức mạnh chiến đấu. Càng giận dữ, càng mạnh.', rarity: 'S', debuffs: ['Suy giảm tinh thần khi sử dụng', 'Giảm tuổi thọ mỗi lần kích hoạt'] },
  { id: 'power-2', name: 'Phân Thân Bóng Tối', description: 'Tạo phân thân từ bóng tối, có thể tấn công và phòng thủ độc lập.', rarity: 'A', debuffs: ['Giảm thể lực khi duy trì'] },
  { id: 'power-3', name: 'Con Mắt Phán Quyết', description: 'Nhìn thấy điểm yếu và ý định thực sự của đối thủ.', rarity: 'A', debuffs: ['Đau đầu khi sử dụng quá lâu'] },
  { id: 'power-4', name: 'Hồi Phục Bằng Sinh Khí', description: 'Hồi phục HP bằng cách hấp thụ sinh khí từ môi trường.', rarity: 'B' },
  { id: 'power-5', name: 'Vũ Khí Hóa Lời Nguyền', description: 'Biến bất kỳ vật thể nào thành vũ khí có sức mạnh lời nguyền.', rarity: 'B' },
];

export default function PowerSelectScreen() {
  const { selectedWorld, settings, setSelectedPower, setScreen } = useGameStore();
  const [powers, setPowers] = useState<Power[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [customInput, setCustomInput] = useState('');

  useEffect(() => {
    async function fetchPowers() {
      if (!selectedWorld || !settings.apiKey) {
        setPowers(FALLBACK_POWERS);
        setLoading(false);
        return;
      }

      try {
        const prompt = buildPowerSelectionPrompt(selectedWorld);
        const response = await callOpenRouter(settings.apiKey, prompt, 'Tạo 5 năng lực.', [], settings.model);
        const parsed = parseAIResponse(response) as { powers?: Power[] } | null;
        if (parsed?.powers && parsed.powers.length > 0) {
          setPowers(parsed.powers);
        } else {
          setPowers(FALLBACK_POWERS);
        }
      } catch {
        setPowers(FALLBACK_POWERS);
      } finally {
        setLoading(false);
      }
    }
    fetchPowers();
  }, [selectedWorld, settings.apiKey]);

  const handleSelect = () => {
    if (selectedId === 'custom') {
      setSelectedPower({
        id: 'custom-power',
        name: 'Năng Lực Tùy Chỉnh',
        description: customInput,
        rarity: 'A',
      });
    } else {
      const power = powers.find((p) => p.id === selectedId);
      if (power) setSelectedPower(power);
    }
    setScreen('story');
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setScreen('starting-options')}
          className="text-mist hover:text-starlight transition-colors mb-4 flex items-center gap-1 text-sm"
        >
          ← Quay lại
        </button>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-starlight mb-2">
          Chọn Năng Lực
        </h1>
        <p className="text-mist mb-8">
          Mỗi thế giới ban cho bạn một <span className="text-royal-gold">siêu năng lực</span>. Chọn khôn ngoan.
        </p>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="w-12 h-12 border-2 border-royal-gold border-t-transparent rounded-full animate-spin" />
            <p className="text-mist text-sm">AI đang tạo năng lực đặc biệt...</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 mb-8">
            {powers.map((power) => (
              <PowerCard
                key={power.id}
                power={power}
                selected={selectedId === power.id}
                onClick={() => setSelectedId(power.id)}
              />
            ))}

            {/* Custom power */}
            <div
              className={`
                p-5 rounded-xl border-2 transition-all duration-200
                ${selectedId === 'custom'
                  ? 'border-royal-gold bg-royal-gold/5'
                  : 'border-white/10 hover:border-white/20 bg-gradient-card'
                }
              `}
              onClick={() => setSelectedId('custom')}
            >
              <h3 className="text-lg font-heading font-bold text-royal-gold mb-2">Tạo Năng Lực Của Bạn</h3>
              <textarea
                value={customInput}
                onChange={(e) => {
                  setCustomInput(e.target.value);
                  setSelectedId('custom');
                }}
                placeholder="Mô tả năng lực bạn muốn có... (AI sẽ thêm debuff nếu quá mạnh)"
                className="w-full bg-transparent border border-white/10 rounded-lg p-3 text-starlight placeholder-mist/40 focus:outline-none focus:border-royal-gold resize-none text-sm"
                rows={3}
              />
            </div>
          </div>
        )}

        {selectedId && (
          <div className="flex justify-center animate-slide-up">
            <Button onClick={handleSelect} size="lg">
              Bắt Đầu Cuộc Phiêu Lưu →
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
