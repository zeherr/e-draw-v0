import { useTranslation } from '@/hooks/useLanguage';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <div className="led-ft">
      <div className="led-ft-d">{t('developed_by')}</div>
      <div className="led-ft-b">AL RAYES EVENTS</div>
      <div className="led-ft-t">{t('excellence_prestige')}</div>
    </div>
  );
}
