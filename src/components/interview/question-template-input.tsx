'use client';

import { useTranslations } from 'next-intl';
import { Textarea } from '@/components/ui/textarea';

const MAX_TEMPLATE_LENGTH = 10000;

interface QuestionTemplateInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function QuestionTemplateInput({ value, onChange }: QuestionTemplateInputProps) {
  const t = useTranslations('interview.setup');

  return (
    <div>
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-amber-500 text-[10px] font-bold text-white">4</span>
        {t('questionTemplateLabel')}
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, MAX_TEMPLATE_LENGTH))}
        placeholder={t('questionTemplatePlaceholder')}
        className="min-h-[160px] resize-y rounded-xl bg-zinc-50 font-mono text-[13px] leading-relaxed dark:bg-zinc-800/50"
      />
      <p className="mt-1 text-xs text-zinc-400">
        {t('questionTemplateHint')}
      </p>
      <p className="mt-0.5 text-right text-[10px] text-zinc-300 dark:text-zinc-600">
        {t('questionTemplateCharCount', { count: value.length })}
      </p>
    </div>
  );
}
