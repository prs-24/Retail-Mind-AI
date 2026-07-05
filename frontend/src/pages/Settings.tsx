import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';
import { useSettings, useLlmOptions, useEmbeddingModelOptions, useUpdateSettings } from '@/hooks/useSettings';
import type { RetrievalSettings } from '@/types';

export function Settings() {
  const { data: settings } = useSettings();
  const { data: llmOptions } = useLlmOptions();
  const { data: embeddingOptions } = useEmbeddingModelOptions();
  const updateSettings = useUpdateSettings();
  const { showToast } = useToast();

  const [form, setForm] = useState<RetrievalSettings | null>(null);

  useEffect(() => {
    if (settings) setForm(settings);
  }, [settings]);

  if (!form) return null;

  const handleSave = () => {
    updateSettings.mutate(form, {
      onSuccess: () => showToast({ title: 'Settings saved', description: 'Retrieval configuration updated', variant: 'success' }),
    });
  };

  return (
    <div className="max-w-3xl space-y-6 p-6">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Model configuration</CardTitle>
            <CardDescription>Choose the language and embedding models powering retrieval and generation.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-5 pt-2">
          <div className="grid gap-2">
            <label className="text-xs font-medium text-slate-600">LLM</label>
            <Select value={form.llmId} onValueChange={(v) => setForm({ ...form, llmId: v })}>
              <SelectTrigger className="w-full sm:w-80"><SelectValue /></SelectTrigger>
              <SelectContent>
                {llmOptions?.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.name} · {option.provider} · {option.contextWindow}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <label className="text-xs font-medium text-slate-600">Embedding model</label>
            <Select value={form.embeddingModelId} onValueChange={(v) => setForm({ ...form, embeddingModelId: v })}>
              <SelectTrigger className="w-full sm:w-80"><SelectValue /></SelectTrigger>
              <SelectContent>
                {embeddingOptions?.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.name} · {option.dimensions}d
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Retrieval parameters</CardTitle>
            <CardDescription>Fine-tune how documents are chunked and ranked during retrieval.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-2">
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-600">Chunk size (tokens)</label>
              <Input
                type="number"
                value={form.chunkSize}
                onChange={(e) => setForm({ ...form, chunkSize: Number(e.target.value) })}
                className="h-7 w-20 text-right"
              />
            </div>
            <Slider
              value={[form.chunkSize]}
              min={128}
              max={2048}
              step={64}
              onValueChange={([v]) => setForm({ ...form, chunkSize: v })}
            />
          </div>

          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-600">Top K results</label>
              <Input
                type="number"
                value={form.topK}
                onChange={(e) => setForm({ ...form, topK: Number(e.target.value) })}
                className="h-7 w-20 text-right"
              />
            </div>
            <Slider value={[form.topK]} min={1} max={20} step={1} onValueChange={([v]) => setForm({ ...form, topK: v })} />
          </div>

          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-600">Temperature</label>
              <span className="text-xs font-medium text-slate-700">{form.temperature.toFixed(2)}</span>
            </div>
            <Slider
              value={[form.temperature]}
              min={0}
              max={1}
              step={0.05}
              onValueChange={([v]) => setForm({ ...form, temperature: v })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Theme customization is managed centrally for this workspace.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="flex items-center justify-between rounded-md border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-slate-700">Dark mode</p>
              <p className="text-xs text-slate-400">Disabled by workspace administrator</p>
            </div>
            <Switch checked={false} disabled />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button onClick={handleSave} disabled={updateSettings.isPending}>
            {updateSettings.isPending ? 'Saving…' : 'Save changes'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
