import { siteText } from '../../lib/site-copy';
import InstallLink from './install-link';

// Phones can't run the extension, so this lets a visitor email themselves the
// install link. Submission is handled by the delegated handler in
// site-behavior.js, and the wrapper only shows below the mobile breakpoint.
export default function ComputerLinkCapture({ lead, utm, language = 'en', buttonLabel, note }) {
  const t = (id) => siteText(`computerLink.${id}`, language);
  const idleNote = note || t('note');
  return (
    <div className="inline-install-cta__mobile cta-email-capture">
      <p className="cta-email-capture__lead">{lead}</p>
      <form className="cta-email-capture__form" data-idle-note={idleNote} noValidate>
        <div className="cta-email-capture__row">
          <input
            type="email"
            name="email"
            className="cta-email-capture__input"
            placeholder="you@example.com"
            required
            autoComplete="email"
            aria-label={t('email')}
          />
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            className="form-honeypot"
            aria-hidden="true"
          />
          <button type="submit" className="button button-small cta-email-capture__submit">
            {buttonLabel || t('submit')}
          </button>
        </div>
        <p className="cta-email-capture__msg" role="status" aria-live="polite">
          {idleNote}
        </p>
      </form>
      {/* Two outcomes, two messages. The API reports whether the install
          email actually went out; site-behavior.js reveals the matching one
          so the success state never claims a delivery that did not happen. */}
      <div className="cta-email-capture__success" hidden>
        <p className="cta-email-capture__result" data-capture-result="sent" hidden>
          {t('sent')}
        </p>
        <p className="cta-email-capture__result" data-capture-result="fallback" hidden>
          {t('fallback')}{' '}
          <InstallLink className="cta-email-capture__result-link" utm={utm}>
            {t('install')}
          </InstallLink>
        </p>
      </div>
    </div>
  );
}
