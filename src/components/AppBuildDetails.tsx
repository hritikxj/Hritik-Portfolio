import VisitCounter from './VisitCounter';
import styles from './AppBuildDetails.module.css';

type Props = {
  stack: readonly string[];
  build?: { lead: string; text: string; tools?: readonly string[] };
  live?: { href: string; label: string };
  visits?: number | null;
};

const standard = { lead: 'Working app.', text: 'I designed the app and used Codex and Claude Code to write the code.' };

export default function AppBuildDetails({ stack, build, live, visits }: Props) {
  const { lead, text } = build ?? standard;
  return (
    <div className={styles.details}>
      <p><strong>{lead}</strong> {text}</p>
      {build?.tools && (
        <dl>
          <dt>Built with</dt>
          <dd>{build.tools.join(' · ')}</dd>
        </dl>
      )}
      <dl>
        <dt>Tech stack</dt>
        <dd>{stack.join(' · ')}</dd>
      </dl>
      {live && (
        <div className={styles.liveRow}>
          <a className={styles.live} href={live.href} target="_blank" rel="noopener noreferrer">
            Open {live.label} <span aria-hidden="true">↗</span>
          </a>
          {visits ? <VisitCounter total={visits} /> : null}
        </div>
      )}
    </div>
  );
}
