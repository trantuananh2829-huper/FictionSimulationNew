import { useGameStore } from '../../state/gameStore';
import Button from '../ui/Button';

export default function SettingsScreen() {
  const { settings, updateSettings, setScreen } = useGameStore();

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-lg mx-auto">
        <button
          onClick={() => setScreen('home')}
          className="text-mist hover:text-starlight transition-colors mb-6 flex items-center gap-1 text-sm"
        >
          ← Quay lại
        </button>

        <h1 className="text-3xl font-heading font-bold text-starlight mb-8">Cài Đặt</h1>

        {/* API Key */}
        <div className="mb-8">
          <label className="block text-mist text-sm font-medium mb-2">OpenRouter API Key</label>
          <input
            type="text"
            value={settings.apiKey}
            onChange={(e) => updateSettings({ apiKey: e.target.value })}
            placeholder="sk-or-v1-..."
            className="w-full bg-midnight-purple/50 border border-white/10 rounded-xl px-4 py-3 text-starlight placeholder-mist/40 focus:outline-none focus:border-royal-gold transition-colors text-sm font-mono"
          />
          <p className="text-mist/50 text-xs mt-2">
            Lấy API key tại{' '}
            <a href="https://openrouter.ai/keys" target="_blank" rel="noopener noreferrer" className="text-royal-gold hover:underline">
              OpenRouter
            </a>
          </p>
        </div>

        {/* Model */}
        <div className="mb-8">
          <label className="block text-mist text-sm font-medium mb-2">Model AI</label>
          <input
            type="text"
            value={settings.model ?? 'openrouter/owl-alpha'}
            onChange={(e) => updateSettings({ model: e.target.value })}
            placeholder="openrouter/owl-alpha"
            className="w-full bg-midnight-purple/50 border border-white/10 rounded-xl px-4 py-3 text-starlight placeholder-mist/40 focus:outline-none focus:border-royal-gold transition-colors text-sm font-mono"
          />
          <p className="text-mist/50 text-xs mt-2">
            Xem danh sách model tại{' '}
            <a href="https://openrouter.ai/models" target="_blank" rel="noopener noreferrer" className="text-royal-gold hover:underline">
              openrouter.ai/models
            </a>
          </p>
        </div>

        {/* Text Speed */}
        <div className="mb-8">
          <label className="block text-mist text-sm font-medium mb-2">
            Tốc độ hiển thị: <span className="text-royal-gold">{settings.textSpeed}ms</span>
          </label>
          <input
            type="range"
            min={10}
            max={200}
            value={settings.textSpeed}
            onChange={(e) => updateSettings({ textSpeed: parseInt(e.target.value) })}
            className="w-full accent-royal-gold"
          />
        </div>

        {/* Audio */}
        <div className="mb-8 p-4 rounded-xl bg-midnight-purple/50 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-mist text-sm">Tắt âm thanh</span>
            <button
              onClick={() => updateSettings({ muted: !settings.muted })}
              className={`w-12 h-6 rounded-full transition-colors ${settings.muted ? 'bg-hp-red/50' : 'bg-royal-gold/50'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.muted ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>

          {!settings.muted && (
            <>
              <div className="mb-4">
                <label className="block text-mist text-xs mb-1">Âm lượng BGM: {settings.bgmVolume}%</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={settings.bgmVolume}
                  onChange={(e) => updateSettings({ bgmVolume: parseInt(e.target.value) })}
                  className="w-full accent-royal-gold"
                />
              </div>
              <div>
                <label className="block text-mist text-xs mb-1">Âm lượng SFX: {settings.sfxVolume}%</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={settings.sfxVolume}
                  onChange={(e) => updateSettings({ sfxVolume: parseInt(e.target.value) })}
                  className="w-full accent-royal-gold"
                />
              </div>
            </>
          )}
        </div>

        {/* Back */}
        <Button onClick={() => setScreen('home')} variant="secondary" fullWidth>
          Quay Về Trang Chủ
        </Button>
      </div>
    </div>
  );
}
