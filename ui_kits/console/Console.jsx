/* Console — a representative product surface (Account & Workspace settings)
   that composes the TezPi primitives. Cosmetic recreation, not production. */
const DS = window.TezPiDesignSystem_05acc0;
const { Button, Input, Card, Badge, Switch, Alert } = DS;

function Icon({ d, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );
}
const icons = {
  grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  cog: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
  check: <path d="M20 6 9 17l-5-5"/>,
};

const nav = [
  ['Overview', 'grid'],
  ['Profile', 'user'],
  ['Notifications', 'bell'],
  ['Security', 'shield'],
  ['Preferences', 'cog'],
];

function Sidebar({ active, setActive }) {
  return (
    <aside style={{
      width: 240, flex: 'none', background: 'var(--surface-base)',
      borderRight: '1px solid var(--border-subtle)', padding: 'var(--space-5)',
      display: 'flex', flexDirection: 'column', gap: 'var(--space-6)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'var(--brand)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800,
          fontFamily: 'var(--font-mono)', boxShadow: 'var(--shadow-sm)' }}>T</div>
        <span style={{ fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.01em' }}>TezPi</span>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
        {nav.map(([label, ic]) => {
          const on = active === label;
          return (
            <button key={label} onClick={() => setActive(label)} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)', minHeight: 'var(--target-comfortable)',
              padding: '0 var(--space-3)', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer',
              fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: on ? 600 : 500,
              color: on ? 'var(--brand-subtle-fg)' : 'var(--text-muted)',
              background: on ? 'var(--brand-subtle)' : 'transparent', textAlign: 'left',
            }}>
              <Icon d={icons[ic]} /> {label}
            </button>
          );
        })}
      </nav>
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
        padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)' }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary-200)',
          color: 'var(--primary-800)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 13 }}>AR</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-heading)' }}>Avery Rao</div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Pro plan</div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ onToggleTheme, dark }) {
  return (
    <header style={{
      height: 64, flex: 'none', display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
      padding: '0 var(--space-8)', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-base)',
    }}>
      <div style={{ flex: 1, maxWidth: 420 }}>
        <Input prefix={<Icon d={icons.search} size={16} />} placeholder="Search settings…" aria-label="Search" />
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <Switch checked={dark} onChange={onToggleTheme} label="Dark" />
        <Button variant="secondary" size="sm">Docs</Button>
        <Button variant="primary" size="sm">Invite</Button>
      </div>
    </header>
  );
}

function ProfilePanel({ onSave, saved }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: 720 }}>
      <div>
        <h1 style={{ fontSize: 'var(--text-h3)', margin: 0 }}>Profile</h1>
        <p style={{ color: 'var(--text-muted)', margin: 'var(--space-2) 0 0' }}>
          Manage how you appear across your workspace.
        </p>
      </div>

      {saved ? (
        <Alert intent="success" title="Profile saved" icon={<Icon d={icons.check} size={16} />}>
          Your changes are live across the workspace.
        </Alert>
      ) : null}

      <Card elevation="sm">
        <Card.Title>Personal details</Card.Title>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginTop: 'var(--space-5)' }}>
          <Input label="Full name" defaultValue="Avery Rao" />
          <Input label="Pronouns" defaultValue="they/them" />
          <Input label="Email" type="email" defaultValue="avery@tezpi.dev" helperText="Used for sign-in and receipts." />
          <Input label="Role" defaultValue="Design System Architect" />
        </div>
        <Card.Footer>
          <Button variant="primary" onClick={onSave}>Save changes</Button>
          <Button variant="ghost">Cancel</Button>
          <span style={{ marginLeft: 'auto' }}><Badge intent="success" dot>Verified</Badge></span>
        </Card.Footer>
      </Card>

      <Card elevation="sm">
        <Card.Title>Notifications</Card.Title>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginTop: 'var(--space-4)' }}>
          {[['Product updates', true], ['Weekly digest', true], ['Mentions & comments', false]].map(([l, d]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: 'var(--space-2) 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-body)' }}>{l}</span>
              <Switch defaultChecked={d} />
            </div>
          ))}
        </div>
      </Card>

      <Card elevation="sm">
        <Card.Title>Danger zone</Card.Title>
        <Card.Body>Permanently delete this workspace and all of its data.</Card.Body>
        <Card.Footer>
          <Button variant="danger">Delete workspace</Button>
        </Card.Footer>
      </Card>
    </div>
  );
}

function OverviewPanel() {
  const stats = [['Designs shipped', '24', 'success', '+12%'], ['Active projects', '3', 'brand', 'this week'], ['Open reviews', '5', 'warning', 'awaiting you']];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: 860 }}>
      <div>
        <h1 style={{ fontSize: 'var(--text-h3)', margin: 0 }}>Overview</h1>
        <p style={{ color: 'var(--text-muted)', margin: 'var(--space-2) 0 0' }}>A quick pulse on your workspace.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
        {stats.map(([label, val, intent, note]) => (
          <Card key={label} elevation="sm">
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>{label}</div>
            <div style={{ fontSize: 'var(--text-h2)', fontWeight: 700, color: 'var(--text-heading)', lineHeight: 1.1, margin: 'var(--space-2) 0' }}>{val}</div>
            <Badge intent={intent}>{note}</Badge>
          </Card>
        ))}
      </div>
      <Alert intent="brand" title="Welcome back">Press ⌘K anywhere to jump between projects.</Alert>
    </div>
  );
}

function Console() {
  const [active, setActive] = React.useState('Profile');
  const [dark, setDark] = React.useState(false);
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const onSave = () => { setSaved(true); setTimeout(() => setSaved(false), 3000); };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--surface-page)', color: 'var(--text-body)' }}>
      <Sidebar active={active} setActive={setActive} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Topbar onToggleTheme={setDark} dark={dark} />
        <main style={{ flex: 1, overflow: 'auto', padding: 'var(--space-8)' }}>
          {active === 'Overview' ? <OverviewPanel /> : <ProfilePanel onSave={onSave} saved={saved} />}
        </main>
      </div>
    </div>
  );
}

window.Console = Console;
