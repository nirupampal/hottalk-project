import { useMemo, useState } from 'react';

const activityItems = [
  {
    label: 'Feature drop',
    time: 'Today · 09:10 PT',
    body: 'Shared feedback on the new live stage controls; wants a way to pin polls.',
    tags: ['product', 'vip']
  },
  {
    label: 'Circle',
    time: 'Yesterday · 18:40 PT',
    body: 'Ran “Creators North Star” session — 82% stayed >35 min, chat velocity +12%.',
    tags: ['community']
  },
  {
    label: 'Support',
    time: 'Mon · 11:05 PT',
    body: 'Flagged echo on iOS; linked logs. Ticket #5831 stays under 2h SLA.',
    tags: ['support', 'product']
  },
  {
    label: 'VIP touch',
    time: 'Sun · 09:20 PT',
    body: 'Sent curated playbooks to her “First 20 Fans” cohort.',
    tags: ['vip', 'community']
  },
  {
    label: 'Signal',
    time: 'Sat · 14:02 PT',
    body: 'Requested slower auto-captions for ESL members; marked as “nice to have”.',
    tags: ['community', 'support']
  }
];

const rituals = [
  { title: 'Creator circle', detail: 'Wed · 17:00 PT · Auto-record + live Q&A', time: 'in 2d' },
  { title: 'VIP drop', detail: 'Thu · 08:30 PT · Push + DM', time: 'in 3d' },
  { title: 'Ops sync', detail: 'Fri · 11:15 PT · w/ Casey (PM)', time: 'in 4d' }
];

const lanes = [
  {
    title: 'Community relaunch',
    detail: 'Redo onboarding sequence + milestone emails.',
    pct: 74,
    sub: 'ETA: Mar 28'
  },
  {
    title: 'Product feedback lane',
    detail: 'Weekly bundle: stage controls, captions, analytics cuts.',
    pct: 52,
    sub: 'Owner: Casey'
  },
  {
    title: 'Support guardrails',
    detail: 'SLA under 90m, set alerts for live sessions.',
    pct: 88,
    sub: 'On track'
  }
];

const miniBoard = [
  { label: 'Sentiment', value: 'A', sub: 'Auto-cooled + fewer escalations.' },
  { label: 'Risk', value: 'Low', sub: 'Last churn signal seen 26d ago.' },
  { label: 'Momentum', value: 'High', sub: '3/4 experiments adopted.' },
  { label: 'Next nudge', value: 'Thu', sub: 'Prep VIP drop assets.' }
];

export default function UserPage() {
  const [filter, setFilter] = useState('all');

  const filteredActivity = activityItems.filter((item) => filter === 'all' || item.tags.includes(filter));

  const pulsePoints = useMemo(() => {
    const samples = Array.from({ length: 16 }, () => 30 + Math.random() * 60);
    const width = 100;
    const height = 100;
    const pts = samples
      .map((value, idx) => {
        const x = (idx / (samples.length - 1)) * width;
        const y = height - value;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
    return { width, height, points: pts };
  }, []);

  return (
    <main>
      <section className="hero glass-card floating">
        <div className="left">
          <div className="eyebrow">User · VIP segment</div>
          <h1>Aria Solano</h1>
          <p className="text-muted">
            Head of Community at Solstice — runs weekly creator circles and async AMAs for 2.3k members.
          </p>
          <div className="tags">
            <span className="badge">Creator coach</span>
            <span className="tag">Joined Feb 2026</span>
            <span className="tag">West Coast</span>
          </div>
          <div className="metrics">
            <div className="metric-card">
              <div className="label">Engagement score</div>
              <div className="value">92</div>
              <div className="delta">▲ 8 pts · last 14d</div>
            </div>
            <div className="metric-card">
              <div className="label">Sessions / month</div>
              <div className="value">18</div>
              <div className="text-muted">Live + async touchpoints</div>
            </div>
            <div className="metric-card">
              <div className="label">CSAT</div>
              <div className="value">4.86</div>
              <div className="delta">stable</div>
            </div>
          </div>
          <div className="quick-actions">
            <button className="quick-card">
              <span className="icon">✶</span>
              <span className="label">Schedule touchpoint</span>
              <span className="text-muted">Pick a slot + auto-send invite.</span>
            </button>
            <button className="quick-card">
              <span className="icon">↗</span>
              <span className="label">Share recap</span>
              <span className="text-muted">Send clipped highlights to her crew.</span>
            </button>
            <button className="quick-card">
              <span className="icon">◎</span>
              <span className="label">Nudge routine</span>
              <span className="text-muted">Remind her Wednesday ritual.</span>
            </button>
            <button className="quick-card">
              <span className="icon">☼</span>
              <span className="label">Spark idea</span>
              <span className="text-muted">Suggest a new format to test.</span>
            </button>
          </div>
        </div>
        <div className="pulse glass-card">
          <h3>Signal pulse</h3>
          <p className="text-muted">Rolling 14-day sentiment vs. baseline.</p>
          <div className="graph" id="pulseGraph">
            <svg viewBox={`0 0 ${pulsePoints.width} ${pulsePoints.height}`} preserveAspectRatio="none">
              <defs>
                <linearGradient id="pulseFill" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <polyline
                fill="url(#pulseFill)"
                stroke="none"
                points={`0,${pulsePoints.height} ${pulsePoints.points} ${pulsePoints.width},${pulsePoints.height}`}
              />
              <polyline
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
                points={pulsePoints.points}
              />
            </svg>
          </div>
          <div className="stat-line">
            <span>Now: balanced</span>
            <span className="badge">Autocalm active</span>
          </div>
          <div className="stat-line">
            <span>Micro-actions set</span>
            <span className="text-muted">Check-in, content clip, DM</span>
          </div>
        </div>
      </section>

      <section className="panel-grid">
        <div className="glass-card activity">
          <div className="section-title">
            Activity
            <small>Past 10 events</small>
          </div>
          <div className="filters">
            {['all', 'product', 'support', 'community', 'vip'].map((tag) => (
              <button
                key={tag}
                className={filter === tag ? 'is-active' : ''}
                onClick={() => setFilter(tag)}
              >
                {tag === 'all' ? 'All' : tag.charAt(0).toUpperCase() + tag.slice(1)}
              </button>
            ))}
          </div>
          <div className="activity-feed" id="activityFeed">
            {filteredActivity.map((item, idx) => (
              <article key={idx} className="activity-card">
                <div className="meta">
                  <span className="badge">{item.label}</span>
                  <span>{item.time}</span>
                </div>
                <div>{item.body}</div>
              </article>
            ))}
          </div>
        </div>

        <div className="glass-card">
          <div className="section-title">
            Next rituals
            <small>Week of Mar 16, 2026</small>
          </div>
          <div className="timeline" id="rituals">
            {rituals.map((item, idx) => (
              <div className="item" key={idx}>
                <div className="bullet" />
                <div>
                  <div className="label">{item.title}</div>
                  <div className="text-muted">{item.detail}</div>
                </div>
                <div className="time">{item.time}</div>
              </div>
            ))}
          </div>

          <div className="preferences">
            <div className="section-title">
              Preferences
              <small>Stay frictionless</small>
            </div>
            <div className="text-muted">• DMs only 9a–6p PT · • Prefers transcripts in Spanish · • No autoplay video.</div>
          </div>
        </div>
      </section>

      <section className="lanes">
        {lanes.map((lane, idx) => (
          <div className="lane-card" key={idx}>
            <div className="section-title">
              {lane.title}
              <small>{idx === 0 ? 'streamlined' : idx === 1 ? 'live' : 'green'}</small>
            </div>
            <div className="text-muted">{lane.detail}</div>
            <div className="progress">
              <span style={{ width: `${lane.pct}%` }} />
            </div>
            <div className="text-muted">{lane.sub}</div>
          </div>
        ))}
      </section>

      <section className="mini-board">
        {miniBoard.map((card, idx) => (
          <div className="mini-card" key={idx}>
            <div className="label">{card.label}</div>
            <div className="value">{card.value}</div>
            <div className="text-muted">{card.sub}</div>
          </div>
        ))}
      </section>
    </main>
  );
}
