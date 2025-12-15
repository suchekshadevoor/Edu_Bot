import React, { useState } from 'react';
import Button from './shared/Button';

interface ApiKeyModalProps {
    onSave: (key: string) => void;
    onClose?: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onSave, onClose }) => {
    const [key, setKey] = useState('');
    const [status, setStatus] = useState<'idle' | 'testing' | 'valid' | 'invalid'>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const validateKeyFormat = (k: string) => k.startsWith('AIza') && k.length > 30;

    const handleTest = async () => {
        if (!validateKeyFormat(key)) {
            setStatus('invalid');
            setErrorMsg("Key should start with 'AIza' and be 39 characters long.");
            return;
        }

        setStatus('testing');
        setErrorMsg('');

        try {
            // Dynamically import to avoid bloat if not needed, or just use fetch
            // Using direct fetch to list models is the most robust test of the key itself
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
            const data = await response.json();

            if (response.ok && data.models) {
                setStatus('valid');
            } else {
                setStatus('invalid');
                setErrorMsg(data.error?.message || "Key failed to list models. Ensure 'Generative Language API' is enabled.");
            }
        } catch (e: any) {
            setStatus('invalid');
            setErrorMsg("Network error verifying key.");
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (key.trim()) {
            if (!validateKeyFormat(key.trim())) {
                if (!confirm("This key doesn't look like a standard Google API key (starts with AIza). Save anyway?")) {
                    return;
                }
            }
            onSave(key.trim());
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md shadow-2xl">
                <h2 className="text-xl font-bold mb-4">Setup Required</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                    To use the AI features, please enter your Google Gemini API Key.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">API Key</label>
                        <div className="flex gap-2">
                            <input
                                type="password"
                                value={key}
                                onChange={(e) => {
                                    setKey(e.target.value);
                                    setStatus('idle');
                                    setErrorMsg('');
                                }}
                                className={`flex-1 px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 ${status === 'invalid' ? 'border-red-500 focus:ring-red-500' :
                                        status === 'valid' ? 'border-green-500 focus:ring-green-500' :
                                            'dark:border-gray-600 focus:ring-primary'
                                    }`}
                                placeholder="AIza..."
                                autoFocus
                            />
                            <Button
                                type="button"
                                onClick={handleTest}
                                disabled={!key.trim() || status === 'testing'}
                                variant="secondary"
                            >
                                {status === 'testing' ? '...' : 'Test'}
                            </Button>
                        </div>
                        {errorMsg && <p className="text-red-500 text-xs mt-1">{errorMsg}</p>}
                        {status === 'valid' && <p className="text-green-500 text-xs mt-1">Key verified successfully!</p>}
                    </div>
                    <div className="flex justify-end gap-2">
                        {onClose && (
                            <Button variant="ghost" type="button" onClick={onClose}>
                                Cancel
                            </Button>
                        )}
                        <Button type="submit" disabled={!key.trim()}>
                            Save API Key
                        </Button>
                    </div>
                </form>
                <div className="mt-4 text-xs text-gray-400 text-center">
                    You can get a free key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google AI Studio</a>.
                </div>
            </div>
        </div>
    );
};

export default ApiKeyModal;
