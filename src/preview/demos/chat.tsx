import { useState } from 'react';
import { ChatBubble, ChatThread, QuickReplies } from '../../components/ui/chat';
import { RichMessage, type RichPart } from '../../components/ui/rich-message';

const parts: { text: string; part: RichPart }[] = [
  { text: 'Delivery is at the Trans Amadi office.', part: { type: 'location', lat: 4.8156, lng: 7.0498, name: 'Trans Amadi office', address: 'Trans Amadi Industrial Layout, Port Harcourt' } },
  { text: "Here's Ada's payslip for November.", part: { type: 'document', url: '#', title: 'Payslip · Ada Obi · Nov 2026', pages: 1, size: 48211, mime: 'application/pdf' } },
  { text: 'Which unit is this for?', part: { type: 'list', title: 'Business units', button: 'Pick a unit', items: [
    { id: 'jerseys', title: 'Jerseys', description: 'Production and sales' }, { id: 'school', title: 'School', description: 'Fees and supplies' },
    { id: 'market', title: 'Market runs' }, { id: 'office', title: 'Office' }, { id: 'farm', title: 'Farm' },
  ] } },
  { text: 'Driver is asking you to pay the seller.', part: { type: 'card', title: 'Pay Musa Meats', subtitle: 'Cow head · agreed by Emeka', lines: [
    { label: 'Amount', value: '₦45,000' }, { label: 'Bank', value: 'GTBank ••••6789' }, { label: 'Name check', value: 'MUSA ABUBAKAR ✓' },
  ], buttons: [{ id: 'paid', label: 'I paid', variant: 'primary' }, { id: 'decline', label: 'Decline', variant: 'danger' }], footer: 'The full account number is only sent to you privately.' } },
  { text: 'Sales this week.', part: { type: 'chart', kind: 'bar', title: 'Sales, last 7 days', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], series: [{ name: 'Sales', values: [42000, 38500, 0, 61000, 55000, 92000, 30500] }], format: 'money', currency: 'NGN' } },
  { text: 'Money in and out by month.', part: { type: 'chart', kind: 'line', title: 'Income vs expenses', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], series: [{ name: 'Income', values: [1200, 1850, 1600, 2400, 2100, 2650] }, { name: 'Expenses', values: [900, 1100, 1500, 1300, 1700, 1450] }], format: 'money', currency: 'CAD' } },
];

export default function ChatDemo() {
  const [log, setLog] = useState<string[]>([]);

  return (
    <div className="mx-auto flex h-[44rem] max-w-md flex-col rounded-2xl border border-border bg-background">
      <ChatThread latestKey={log.length}>
        {parts.map(({ text, part }, i) => (
          <ChatBubble key={i} side="assistant" meta="Manilla · 9:41" rich={<RichMessage part={part} onAction={(_, label) => setLog((l) => [...l, label])} />}>
            {text}
          </ChatBubble>
        ))}
        {log.map((l, i) => <ChatBubble key={`r${i}`} side="mine" status="sent">{l}</ChatBubble>)}
        <QuickReplies options={[{ value: 'more', label: 'Show more' }]} onSelect={(o) => setLog((l) => [...l, o.label])} />
      </ChatThread>
    </div>
  );
}
