import InlineInstallCta from './inline-install-cta';
import KineticDemo from './kinetic-demo';

export default function DemoCtaExperiment({ ctaProps = {}, scenes }) {
  return (
    <>
      <InlineInstallCta {...ctaProps} placement="inline" />
      <KineticDemo scenes={scenes} />
    </>
  );
}
