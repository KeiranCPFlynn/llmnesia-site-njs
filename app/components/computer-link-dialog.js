import ComputerLinkCapture from './computer-link-capture';
import { languageCampaign } from '../../lib/site-language';
import { siteText } from '../../lib/site-copy';

export default function ComputerLinkDialog({ language }) {
  const t = (id) => siteText(`chrome.${id}`, language);
  return (
  <dialog className="computer-link-dialog" id="computer-link-dialog" aria-labelledby="computer-link-title">
    <div className="computer-link-dialog__header">
      <h2 id="computer-link-title">{t('sendToComputer')}</h2>
      <form method="dialog">
        <button type="submit" className="button button-ghost button-small">{t('closeComputerLink')}</button>
      </form>
    </div>
    <ComputerLinkCapture
      language={language}
      lead={t('computerLinkLead')}
      utm={{ utm_source: 'website', utm_medium: 'mobile_capture_fallback', utm_campaign: 'mobile_install_link', ...languageCampaign(language) }}
    />
  </dialog>
  );
}
