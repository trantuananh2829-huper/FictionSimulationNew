import { useState, useEffect } from 'react';
import { useGameStore } from '../../state/gameStore';
import { callOpenRouter, parseAIResponse } from '../../engine/openrouter';
import { buildStartingOptionsPrompt } from '../../engine/prompts';
import Button from '../ui/Button';

interface StartingOption {
  id: string;
  title: string;
  description: string;
}

const FALLBACK_OPTIONS: StartingOption[] = [
  { id: 'start-1', title: 'Xuất hiện tại một ngôi làng hẻo lánh', description: 'Bạn tỉnh dậy ở một ngôi làng nhỏ, không ai biết bạn là ai. Bạn có một thanh kiếm cũ và một túi tiền nhỏ.' },
  { id: 'start-2', title: 'Được triệu hồi bởi một thế lực cổ đại', description: 'Một ánh sáng chói lòa, và bạn thấy mình đứng trước một thế lực cổ đại đang chờ đợi.' },
  { id: 'start-3', title: 'Gia nhập tổ chức bí ẩn', description: 'Bạn nhận được một lá thư mời từ một tổ chức bí ẩn, hứa hẹn sức mạnh và bí mật.' },
];

export default function StartingOptionsScreen() {
  const { selectedWorld, selectedCharacter, settings, setStartingOption, setScreen } = useGameStore();
  const [options, setOptions] = useState<StartingOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [customInput, setCustomInput] = useState('');

  useEffect(() => {
    async function fetchOptions() {
      if (!selectedWorld || !settings.apiKey) {
        setOptions(FALLBACK_OPTIONS);
        setLoading(false);
        return;
      }

      try {
        const prompt = buildStartingOptionsPrompt(selectedWorld, selectedCharacter);
        const response = await callOpenRouter(settings.apiKey, prompt, 'Tạo 3 cách khởi đầu.', [], settings.model);
        const parsed = parseAIResponse(response) as { options?: StartingOption[] } | null;
        if (parsed?.options && parsed.options.length > 0) {
          setOptions(parsed.options);
        } else {
          setOptions(FALLBACK_OPTIONS);
        }
      } catch {
        setOptions(FALLBACK_OPTIONS);
      } finally {
        setLoading(false);
      }
    }
    fetchOptions();
  }, [selectedWorld, selectedCharacter, settings.apiKey]);

  const handleSelect = () => {
    if (selectedId === 'custom') {
      setStartingOption(customInput);
    } else {
      const opt = options.find((o) => o.id === selectedId);
      setStartingOption(opt ? `${opt.title}: ${opt.description}` : '');
    }
    // Canon characters skip power select (power is pre-set)
    setScreen(selectedCharacter ? 'story' : 'power-select');
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setScreen(selectedCharacter ? 'story-point-select' : 'character-create')}
          className="text-mist hover:text-starlight transition-colors mb-4 flex items-center gap-1 text-sm"
        >
          ← Quay lại
        </button>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-starlight mb-2">
          Cách Khởi Đầu
        </h1>
        <p className="text-mist mb-8">
          Chọn cách bạn đến với thế giới <span className="text-royal-gold">{selectedWorld?.name}</span>.
          {selectedCharacter && (
            <span className="ml-1 text-royal-gold/70">Nhập vai: {selectedCharacter.name}</span>
          )}
        </p>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="w-12 h-12 border-2 border-royal-gold border-t-transparent rounded-full animate-spin" />
            <p className="text-mist text-sm">AI đang tạo bối cảnh khởi đầu...</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 mb-8">
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedId(opt.id)}
                className={`
                  text-left p-5 rounded-xl border-2 transition-all duration-200
                  ${selectedId === opt.id
                    ? 'border-royal-gold bg-royal-gold/5'
                    : 'border-white/10 hover:border-white/20 bg-midnight-purple/30'
                  }
                `}
              >
                <h3 className="text-lg font-heading font-bold text-starlight mb-1">{opt.title}</h3>
                <p className="text-sm text-mist">{opt.description}</p>
              </button>
            ))}

            {/* Custom option */}
            <div
              className={`
                p-5 rounded-xl border-2 transition-all duration-200
                ${selectedId === 'custom'
                  ? 'border-royal-gold bg-royal-gold/5'
                  : 'border-white/10 hover:border-white/20 bg-midnight-purple/30'
                }
              `}
              onClick={() => setSelectedId('custom')}
            >
              <h3 className="text-lg font-heading font-bold text-starlight mb-2">Tùy Chỉnh</h3>
              <textarea
                value={customInput}
                onChange={(e) => {
                  setCustomInput(e.target.value);
                  setSelectedId('custom');
                }}
                placeholder="Mô tả cách khởi đầu của bạn..."
                className="w-full bg-transparent border border-white/10 rounded-lg p-3 text-starlight placeholder-mist/40 focus:outline-none focus:border-royal-gold resize-none text-sm"
                rows={3}
              />
            </div>
          </div>
        )}

        {selectedId && (
          <div className="flex justify-center animate-slide-up">
            <Button onClick={handleSelect} size="lg">
              {selectedCharacter ? 'Bắt Đầu Câu Chuyện →' : 'Chọn Năng Lực →'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
