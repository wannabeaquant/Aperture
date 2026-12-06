'use client';
import { useRef, useState } from 'react';
import { track } from '@/lib/attrib';
import { VOICE_RATES, WA_RATES, WA_FREE_SERVICE, GST, inr } from '@/lib/resources/rates';

const num = (s: string) => { const n = parseFloat(s.replace(/,/g, '')); return Number.isFinite(n) && n > 0 ? n : 0; };

function Field({ label, value, set, unit, hint }: { label: string; value: string; set: (v: string) => void; unit?: string; hint?: string }) {
  return (
    <label className="calc-f">
      <span>{label}</span>
      <span className="calc-in"><input inputMode="decimal" aria-label={label} value={value} onChange={(e) => set(e.target.value)} />{unit && <em>{unit}</em>}</span>
      {hint && <small>{hint}</small>}
    </label>
  );
}

function Gst({ on, set }: { on: boolean; set: (v: boolean) => void }) {
  return <label className="calc-chk"><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} /> Add GST at 18%</label>;
}

function Out({ rows }: { rows: [string, string, boolean?][] }) {
  return (
    <dl className="calc-out" aria-live="polite">
      {rows.map(([k, v, big]) => <div key={k} className={big ? 'big' : ''}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

const ratesOptions = (
  <>
    {VOICE_RATES.map((r) => <option key={r.id} value={r.id}>{r.name}, {r.plan}: ₹{r.inr} a minute</option>)}
    <option value="custom">Another rate (enter it below)</option>
  </>
);

/** AI calling cost: calls x connected minutes x a published per-minute rate. */
export function CallingCost() {
  const [calls, setCalls] = useState('3000');
  const [mins, setMins] = useState('2');
  const [rate, setRate] = useState(VOICE_RATES[0].id);
  const [custom, setCustom] = useState('');
  const [extra, setExtra] = useState('');
  const [gst, setGst] = useState(true);
  const minutes = num(calls) * num(mins);
  const perMin = (rate === 'custom' ? num(custom) : VOICE_RATES.find((r) => r.id === rate)!.inr) + num(extra);
  const tax = gst ? 1 + GST : 1;
  const month = minutes * perMin * tax;
  return (
    <div className="calc">
      <div className="calc-ins">
        <Field label="Calls connected each month" value={calls} set={setCalls} />
        <Field label="Average length of a connected call" value={mins} set={setMins} unit="minutes" />
        <label className="calc-f"><span>Per-minute rate</span><select value={rate} onChange={(e) => setRate(e.target.value)}>{ratesOptions}</select></label>
        {rate === 'custom' && <Field label="Your rate" value={custom} set={setCustom} unit="₹ a minute" />}
        <Field label="Telephony, if billed separately" value={extra} set={setExtra} unit="₹ a minute" hint="Leave empty if the rate already includes the phone line." />
        <Gst on={gst} set={setGst} />
      </div>
      <Out rows={[
        ['Connected minutes a month', minutes.toLocaleString('en-IN')],
        ['Cost per connected call', inr(num(mins) * perMin * tax, 2)],
        ['AI calling cost a month', inr(month), true],
      ]} />
      <div className="doc-tbl calc-tbl">
        <table>
          <thead><tr><th>Provider and plan</th><th>Rate</th><th>Your month{gst ? ', with GST' : ''}</th></tr></thead>
          <tbody>
            {VOICE_RATES.map((r) => (
              <tr key={r.id} className={r.id === rate ? 'top' : ''}><td>{r.name}, {r.plan}</td><td>₹{r.inr} a minute</td><td>{inr(minutes * (r.inr + num(extra)) * tax)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** AI against people for the same calling volume. All team inputs are the user's own figures. */
export function AiVsHuman() {
  const [agents, setAgents] = useState('20');
  const [cost, setCost] = useState('30000');
  const [talk, setTalk] = useState('180');
  const [days, setDays] = useState('26');
  const [share, setShare] = useState('40');
  const [rate, setRate] = useState(VOICE_RATES[0].id);
  const [custom, setCustom] = useState('');
  const teamMonth = num(agents) * num(cost);
  const teamMinutes = num(agents) * num(talk) * num(days);
  const perMinTeam = teamMinutes ? teamMonth / teamMinutes : 0;
  const aiRate = rate === 'custom' ? num(custom) : VOICE_RATES.find((r) => r.id === rate)!.inr;
  const moved = teamMinutes * Math.min(num(share), 100) / 100;
  const aiCost = moved * aiRate;
  const teamCostMoved = moved * perMinTeam;
  return (
    <div className="calc">
      <div className="calc-ins">
        <p className="calc-note">The first five values are examples. Replace them with your own team’s figures.</p>
        <Field label="Calling agents" value={agents} set={setAgents} />
        <Field label="Monthly cost per agent" value={cost} set={setCost} unit="₹" hint="Salary plus seat, software, supervision and other overhead." />
        <Field label="Talk time per agent per day" value={talk} set={setTalk} unit="minutes" />
        <Field label="Working days a month" value={days} set={setDays} />
        <Field label="Share of minutes the AI would handle" value={share} set={setShare} unit="%" />
        <label className="calc-f"><span>AI per-minute rate</span><select value={rate} onChange={(e) => setRate(e.target.value)}>{ratesOptions}</select></label>
        {rate === 'custom' && <Field label="Your rate" value={custom} set={setCustom} unit="₹ a minute" />}
      </div>
      <Out rows={[
        ['Your team’s cost per talk minute', inr(perMinTeam, 2)],
        ['Minutes moved to AI each month', Math.round(moved).toLocaleString('en-IN')],
        ['AI rate per talk minute', inr(aiRate, 2)],
        ['Team cost of those minutes', inr(teamCostMoved)],
        ['AI cost of those minutes', inr(aiCost)],
        ...(teamCostMoved >= aiCost
          ? [['Saving a year with AI', inr((teamCostMoved - aiCost) * 12)], ['Saving a month with AI', inr(teamCostMoved - aiCost), true]] as [string, string, boolean?][]
          : [['Difference a month at these figures', inr(aiCost - teamCostMoved), true]] as [string, string, boolean?][]),
      ]} />
    </div>
  );
}

/** WhatsApp Business Platform message charges, using Meta's rates for India. */
export function WhatsAppCost() {
  const [mkt, setMkt] = useState('5000');
  const [util, setUtil] = useState('3000');
  const [auth, setAuth] = useState('0');
  const [svc, setSvc] = useState('4000');
  const [nums, setNums] = useState('1');
  const [gst, setGst] = useState(false);
  const free = num(nums) * WA_FREE_SERVICE;
  const lines: [string, number][] = [
    ['Marketing', num(mkt) * WA_RATES.marketing],
    ['Utility', num(util) * WA_RATES.utility],
    ['Authentication', num(auth) * WA_RATES.authentication],
    ['Service', Math.max(0, num(svc) - free) * WA_RATES.service],
  ];
  const total = lines.reduce((s, [, v]) => s + v, 0) * (gst ? 1 + GST : 1);
  return (
    <div className="calc">
      <div className="calc-ins">
        <Field label="Marketing messages a month" value={mkt} set={setMkt} hint={`₹${WA_RATES.marketing} each: offers, announcements, reminders to buy.`} />
        <Field label="Utility messages a month" value={util} set={setUtil} hint={`₹${WA_RATES.utility} each: order, booking and payment updates.`} />
        <Field label="Authentication messages a month" value={auth} set={setAuth} hint={`₹${WA_RATES.authentication} each: one-time codes.`} />
        <Field label="Service messages a month" value={svc} set={setSvc} hint={`₹${WA_RATES.service} each after the first ${WA_FREE_SERVICE.toLocaleString('en-IN')} free per number.`} />
        <Field label="WhatsApp business numbers" value={nums} set={setNums} />
        <Gst on={gst} set={setGst} />
      </div>
      <Out rows={[...lines.map(([k, v]) => [k, inr(v, 2)] as [string, string]), ['Meta charges a month', inr(total, 2), true]]} />
    </div>
  );
}

/** Time and money a repeated task costs, and how much automating part of it would return. */
export function AutomationSavings() {
  const [mins, setMins] = useState('10');
  const [times, setTimes] = useState('100');
  const [hourly, setHourly] = useState('300');
  const [share, setShare] = useState('70');
  const perMonth = num(mins) * num(times) * 52 / 12 / 60;
  const saved = perMonth * Math.min(num(share), 100) / 100;
  return (
    <div className="calc">
      <div className="calc-ins">
        <p className="calc-note">The values are examples. Replace them with the task you want to automate.</p>
        <Field label="Minutes the task takes each time" value={mins} set={setMins} unit="minutes" />
        <Field label="Times it is done each week" value={times} set={setTimes} hint="Across everyone who does it." />
        <Field label="Cost of an hour of that person’s time" value={hourly} set={setHourly} unit="₹" />
        <Field label="Share of the work automation would take over" value={share} set={setShare} unit="%" hint="Most automations leave checks and exceptions to a person." />
      </div>
      <Out rows={[
        ['Hours the task takes a month', perMonth.toFixed(1)],
        ['Hours returned a month', saved.toFixed(1)],
        ['Value of those hours a month', inr(saved * num(hourly))],
        ['Value over a year', inr(saved * num(hourly) * 12), true],
      ]} />
    </div>
  );
}

const pct = (s: string) => Math.min(num(s), 100) / 100;
const n0 = (n: number) => Math.round(n).toLocaleString('en-IN');

/** Cash on delivery orders that come back, and what confirming them before dispatch is worth. */
export function CodRto() {
  const [orders, setOrders] = useState('3000');
  const [cod, setCod] = useState('60');
  const [rto, setRto] = useState('25');
  const [cost, setCost] = useState('150');
  const [cut, setCut] = useState('20');
  const [how, setHow] = useState('whatsapp');
  const [mins, setMins] = useState('1');
  const codOrders = num(orders) * pct(cod);
  const returns = codOrders * pct(rto);
  const avoided = returns * pct(cut);
  const confirm = how === 'whatsapp' ? codOrders * WA_RATES.utility : codOrders * num(mins) * VOICE_RATES[0].inr;
  const net = avoided * num(cost) - confirm;
  return (
    <div className="calc">
      <div className="calc-ins">
        <p className="calc-note">The values are examples. Replace them with your own order data.</p>
        <Field label="Orders a month" value={orders} set={setOrders} />
        <Field label="Share paid cash on delivery" value={cod} set={setCod} unit="%" />
        <Field label="Cash on delivery orders returned to origin" value={rto} set={setRto} unit="%" />
        <Field label="Cost of one returned order" value={cost} set={setCost} unit="₹" hint="Shipping both ways, packing, handling and damaged stock." />
        <Field label="Share of returns you expect confirmation to prevent" value={cut} set={setCut} unit="%" hint="Your assumption. Measure it on a sample of orders before relying on it." />
        <label className="calc-f"><span>How orders are confirmed</span><select value={how} onChange={(e) => setHow(e.target.value)}>
          <option value="whatsapp">WhatsApp utility message, ₹{WA_RATES.utility} each</option>
          <option value="call">AI call, ₹{VOICE_RATES[0].inr} a minute ({VOICE_RATES[0].name})</option>
        </select></label>
        {how === 'call' && <Field label="Length of a confirmation call" value={mins} set={setMins} unit="minutes" />}
      </div>
      <Out rows={[
        ['Returned orders a month', n0(returns)],
        ['What those returns cost a month', inr(returns * num(cost))],
        ['Returns prevented', n0(avoided)],
        ['Confirmation charges a month', inr(confirm)],
        [net >= 0 ? 'Net saving a month' : 'Net extra cost a month', inr(Math.abs(net)), true],
      ]} />
    </div>
  );
}

/** Revenue that goes with calls nobody answers and nobody returns. */
export function MissedCalls() {
  const [missed, setMissed] = useState('50');
  const [fresh, setFresh] = useState('60');
  const [lost, setLost] = useState('50');
  const [win, setWin] = useState('20');
  const [value, setValue] = useState('5000');
  const calls = num(missed) * 52 / 12;
  const gone = calls * pct(fresh) * pct(lost);
  const sales = gone * pct(win);
  return (
    <div className="calc">
      <div className="calc-ins">
        <p className="calc-note">The values are examples. Your phone or telephony report shows the real number of missed calls.</p>
        <Field label="Missed calls a week" value={missed} set={setMissed} />
        <Field label="Share that are new enquiries" value={fresh} set={setFresh} unit="%" />
        <Field label="Share of those you never reach again" value={lost} set={setLost} unit="%" />
        <Field label="Share of enquiries that become customers" value={win} set={setWin} unit="%" />
        <Field label="Value of one new customer" value={value} set={setValue} unit="₹" />
      </div>
      <Out rows={[
        ['Missed calls a month', n0(calls)],
        ['New enquiries never reached', n0(gone)],
        ['Customers lost a month', sales.toFixed(1)],
        ['Revenue lost a month', inr(sales * num(value))],
        ['Revenue lost a year', inr(sales * num(value) * 12), true],
      ]} />
    </div>
  );
}

/** Agent time that goes into dials nobody answers. */
export function DiallingTime() {
  const [agents, setAgents] = useState('10');
  const [dials, setDials] = useState('150');
  const [connect, setConnect] = useState('35');
  const [secs, setSecs] = useState('40');
  const [hours, setHours] = useState('8');
  const [days, setDays] = useState('26');
  const [cost, setCost] = useState('25000');
  const perDay = num(dials) * (1 - pct(connect)) * num(secs) / 60;
  const share = num(hours) ? Math.min(perDay / (num(hours) * 60), 1) : 0;
  return (
    <div className="calc">
      <div className="calc-ins">
        <p className="calc-note">The values are examples. Your dialer report gives dials, connect rate and ring time.</p>
        <Field label="Calling agents" value={agents} set={setAgents} />
        <Field label="Dials per agent per day" value={dials} set={setDials} />
        <Field label="Share of dials that connect" value={connect} set={setConnect} unit="%" />
        <Field label="Time spent on a dial that does not connect" value={secs} set={setSecs} unit="seconds" hint="Dialling, ringing and noting the result." />
        <Field label="Working hours a day" value={hours} set={setHours} />
        <Field label="Working days a month" value={days} set={setDays} />
        <Field label="Monthly cost per agent" value={cost} set={setCost} unit="₹" />
      </div>
      <Out rows={[
        ['Minutes per agent per day on unanswered dials', n0(perDay)],
        ['Share of the working day', `${(share * 100).toFixed(1)}%`],
        ['Team hours a month', n0(perDay * num(agents) * num(days) / 60)],
        ['Team cost of that time a month', inr(share * num(agents) * num(cost)), true],
      ]} />
    </div>
  );
}

/** How many calls a manual quality team can review, and what reviewing all of them would take. */
export function QaCoverage() {
  const [calls, setCalls] = useState('20000');
  const [share, setShare] = useState('2');
  const [review, setReview] = useState('10');
  const [hours, setHours] = useState('160');
  const [cost, setCost] = useState('35000');
  const reviewed = num(calls) * pct(share);
  const all = num(calls) * num(review) / 60;
  const people = num(hours) ? all / num(hours) : 0;
  return (
    <div className="calc">
      <div className="calc-ins">
        <p className="calc-note">The values are examples. Replace them with your floor’s figures.</p>
        <Field label="Connected calls a month" value={calls} set={setCalls} />
        <Field label="Share reviewed today" value={share} set={setShare} unit="%" />
        <Field label="Time to listen to and score one call" value={review} set={setReview} unit="minutes" />
        <Field label="Review hours per reviewer a month" value={hours} set={setHours} />
        <Field label="Monthly cost per reviewer" value={cost} set={setCost} unit="₹" />
      </div>
      <Out rows={[
        ['Calls reviewed a month', n0(reviewed)],
        ['Calls nobody reviews', n0(Math.max(0, num(calls) - reviewed))],
        ['Review hours used today', n0(reviewed * num(review) / 60)],
        ['Review hours to score every call', n0(all)],
        ['Reviewers needed to score every call', people.toFixed(1)],
        ['Their cost a month', inr(people * num(cost)), true],
      ]} />
    </div>
  );
}

/** A per-minute platform against running voice AI on your own servers. */
export function SelfHostBreakEven() {
  const [mins, setMins] = useState('100000');
  const [rate, setRate] = useState(VOICE_RATES[0].id);
  const [custom, setCustom] = useState('');
  const [fixed, setFixed] = useState('150000');
  const [vary, setVary] = useState('1');
  const [build, setBuild] = useState('600000');
  const perMin = rate === 'custom' ? num(custom) : VOICE_RATES.find((r) => r.id === rate)!.inr;
  const platform = num(mins) * perMin;
  const own = num(fixed) + num(mins) * num(vary);
  const saving = platform - own;
  const margin = perMin - num(vary);
  return (
    <div className="calc">
      <div className="calc-ins">
        <p className="calc-note">The self-hosted values are examples, not a quote. Replace them with figures from whoever would run your servers.</p>
        <Field label="Connected minutes a month" value={mins} set={setMins} />
        <label className="calc-f"><span>Platform per-minute rate</span><select value={rate} onChange={(e) => setRate(e.target.value)}>{ratesOptions}</select></label>
        {rate === 'custom' && <Field label="Your rate" value={custom} set={setCustom} unit="₹ a minute" />}
        <Field label="Self-hosted fixed cost a month" value={fixed} set={setFixed} unit="₹" hint="Servers or GPUs, monitoring and the people who maintain it." />
        <Field label="Self-hosted cost per minute" value={vary} set={setVary} unit="₹" hint="Telephony and any model or speech service you still pay for by use." />
        <Field label="One-time build cost" value={build} set={setBuild} unit="₹" />
      </div>
      <Out rows={[
        ['Platform cost a month', inr(platform)],
        ['Self-hosted running cost a month', inr(own)],
        ['Minutes a month where running costs are equal', margin > 0 ? Math.ceil(num(fixed) / margin).toLocaleString('en-IN') : 'Not reached'],
        ['Difference a month', `${inr(Math.abs(saving))} ${saving >= 0 ? 'lower self-hosted' : 'lower on the platform'}`],
        ['Months to recover the build cost', saving > 0 ? (num(build) / saving).toFixed(1) : 'Not recovered', true],
      ]} />
    </div>
  );
}

const MAP: Record<string, () => React.JSX.Element> = { 'ai-calling-cost-calculator': CallingCost, 'ai-vs-human-calling-cost': AiVsHuman, 'whatsapp-api-cost-calculator': WhatsAppCost, 'automation-savings-calculator': AutomationSavings,
  'cod-rto-cost-calculator': CodRto, 'missed-call-cost-calculator': MissedCalls, 'telecaller-dialling-time-calculator': DiallingTime,
  'call-quality-coverage-calculator': QaCoverage, 'self-hosted-voice-ai-cost-calculator': SelfHostBreakEven };

/** Renders the calculator for a tool page by slug. */
/** Logs the inputs a visitor settles on (4 seconds after their last change), so we see the volumes buyers plan for. */
export default function Calculator({ slug }: { slug: string }) {
  const C = MAP[slug];
  const box = useRef<HTMLDivElement>(null), timer = useRef<ReturnType<typeof setTimeout>>(undefined), last = useRef('');
  const onChange = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const els = box.current ? [...box.current.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select')] : [];
      const text = els.map((e) => `${(e.getAttribute('aria-label') || e.closest('label')?.querySelector('span')?.textContent || e.closest('label')?.textContent || 'field').trim().slice(0, 40)}=${e instanceof HTMLInputElement && e.type === 'checkbox' ? (e.checked ? 'yes' : 'no') : e.value}`).join('; ');
      if (text && text !== last.current) { last.current = text; track('tool', `${slug}: ${text}`); }
    }, 4000);
  };
  return C ? <div ref={box} onChangeCapture={onChange}><C /></div> : null;
}
