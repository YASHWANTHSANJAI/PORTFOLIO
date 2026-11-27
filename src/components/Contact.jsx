import { useState } from 'react';
import { profile } from '../data.js';
import Panel from './Panel.jsx';
import SectionHead from './SectionHead.jsx';

const Ic = {
  mail: 'M2 5h20v14H2V5Zm2 2v.5l8 5 8-5V7H4Zm16 2.85-8 5-8-5V17h16V9.85Z',
  copy: 'M8 3h11v14H8V3Zm2 2v10h7V5h-7ZM4 7h2v12h9v2H4V7Z',
  linkedin: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z',
  github: 'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z',
};
const Icon = ({ d }) => <span className="reach-ic"><svg viewBox="0 0 24 24"><path d={d} /></svg></span>;

export default function Contact({ resume }) {
  const [copied, setCopied] = useState('Click to copy');
  const [status, setStatus] = useState('');

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied('Copied ✓'); }
    catch { setCopied(profile.email); }
    setTimeout(() => setCopied('Click to copy'), 2200);
  };

  const submit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    if (!d.name.trim() || !d.message.trim()) return setStatus('⚠ Add your name and a message.');
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return setStatus('⚠ That email address doesn’t look right.');
    const subject = `[Portfolio] ${d.topic} — ${d.name.trim()}`;
    const body = `${d.message.trim()}\n\n— ${d.name.trim()}${d.email ? `\n${d.email.trim()}` : ''}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('▸ Opening your email app…');
  };

  return (
    <section id="contact">
      <SectionHead index="05 // Comms uplink" title="Let’s assemble" outline="something."
        note="Have a question, an opportunity or an idea worth building? Open a channel — it goes straight to my inbox." />
      <div className="contact-grid">
        <Panel as="aside" spot={false}>
          <p className="panel-title">Pick a channel<span>04 LINKS</span></p>
          <a className="reach" href={`mailto:${profile.email}`}>
            <Icon d={Ic.mail} /><span><small>Email</small><strong>{profile.email}</strong></span>
          </a>
          <button className="reach" type="button" onClick={copy}>
            <Icon d={Ic.copy} /><span><small>Copy email</small><strong>{copied}</strong></span>
          </button>
          <a className="reach" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Icon d={Ic.linkedin} /><span><small>LinkedIn</small><strong>{profile.name} ↗</strong></span>
          </a>
          <a className="reach" href={profile.github} target="_blank" rel="noopener noreferrer">
            <Icon d={Ic.github} /><span><small>GitHub</small><strong>{profile.githubUser} ↗</strong></span>
          </a>
          {resume && <a className="btn" href="/resume.pdf" download style={{ width: '100%', marginTop: 6 }}>Download résumé</a>}
          <div className="channel"><i />CHANNEL OPEN · REPLIES BY EMAIL</div>
        </Panel>

        <Panel as="form" spot={false} noValidate onSubmit={submit}>
          <p className="panel-title">Compose transmission<span>DIRECT</span></p>
          <div className="form-row">
            <label className="field"><span>Your name</span><input name="name" type="text" placeholder="Name" autoComplete="name" required /></label>
            <label className="field"><span>Your email</span><input name="email" type="email" placeholder="you@example.com" autoComplete="email" /></label>
          </div>
          <label className="field"><span>Topic</span>
            <select name="topic" defaultValue="General query">
              <option>General query</option>
              <option>Internship / opportunity</option>
              <option>Project collaboration</option>
              <option>Feedback on my work</option>
            </select>
          </label>
          <label className="field"><span>Message</span><textarea name="message" placeholder="Write your message…" required /></label>
          <p className="form-note">This form prepares the message in your email app — nothing is stored or sent by the page itself.</p>
          <button className="btn btn-primary form-submit" type="submit">Transmit message <span aria-hidden="true">↗</span></button>
          <p className="form-status" role="status">{status}</p>
        </Panel>
      </div>
    </section>
  );
}
