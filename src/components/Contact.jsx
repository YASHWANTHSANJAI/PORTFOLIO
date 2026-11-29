import { useEffect, useState } from 'react';
import { profile } from '../data.js';
import SectionHead from './SectionHead.jsx';

const istTime = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });

export default function Contact({ resume }) {
  const [copied, setCopied] = useState('Copy email');
  const [status, setStatus] = useState('');
  const [time, setTime] = useState(istTime);

  useEffect(() => {
    const t = setInterval(() => setTime(istTime()), 15000);
    return () => clearInterval(t);
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied('Copied ✓'); }
    catch { setCopied(profile.email); }
    setTimeout(() => setCopied('Copy email'), 2200);
  };

  const submit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    if (!d.name.trim() || !d.message.trim()) return setStatus('Please add your name and a message.');
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return setStatus('That email address doesn’t look right.');
    const subject = `[Portfolio] ${d.topic} — ${d.name.trim()}`;
    const body = `${d.message.trim()}\n\n— ${d.name.trim()}${d.email ? `\n${d.email.trim()}` : ''}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('Opening your email app…');
  };

  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead num="05" label="Contact" title={['Let’s assemble', <><em>something.</em></>]}
          note="Have a question, an opportunity or an idea worth building? Write to me — it goes straight to my inbox." />
        <div className="big-mail reveal">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="copy-btn" type="button" onClick={copy}>{copied}</button>
        </div>
        <div className="contact">
          <form className="form reveal" noValidate onSubmit={submit}>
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
            <p className="form-note">This prepares the message in your email app — nothing is stored or sent by the page itself.</p>
            <button className="btn btn-primary form-submit" type="submit">Send message <span aria-hidden="true">↗</span></button>
            <p className="form-status" role="status">{status}</p>
          </form>
          <aside className="side reveal">
            <div>
              <h4>Elsewhere</h4>
              <ul className="links">
                <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn<small>{profile.name}</small></span><b>↗</b></a></li>
                <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><span>GitHub<small>{profile.githubUser}</small></span><b>↗</b></a></li>
                <li><a href={`mailto:${profile.email}`}><span>Email<small>{profile.email}</small></span><b>↗</b></a></li>
                {resume && <li><a href="/resume.pdf" download><span>Résumé<small>PDF download</small></span><b>↓</b></a></li>}
              </ul>
            </div>
            <div className="avail">
              <p><i />Open to opportunities</p>
              <small>Internships · Projects · Collaboration</small>
              <div className="clock">LOCAL TIME · IST <b>{time}</b></div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
