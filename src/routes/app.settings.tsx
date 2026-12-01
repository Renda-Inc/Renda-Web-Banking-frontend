import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Check, ChevronDown, Copy, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useIsBusiness } from "@/components/renda/mode";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "plan", label: "Plan" },
  { id: "notifications", label: "Notifications" },
  { id: "security", label: "Security" },
  { id: "help", label: "Help" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export const Route = createFileRoute("/app/settings")({
  validateSearch: (search: Record<string, unknown>): { tab: TabId } => ({
    tab: TABS.some((t) => t.id === search["tab"]) ? (search["tab"] as TabId) : "profile",
  }),
  head: () => ({
    meta: [
      { title: "Settings · Renda Web" },
      { name: "description", content: "Your Renda profile, plan, notifications, security and help." },
      { property: "og:title", content: "Settings · Renda Web" },
      { property: "og:description", content: "Manage your Renda account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Settings,
});

const fieldLabel = "text-[13.5px] font-medium text-ink";
const fieldCls =
  "h-11 w-full rounded-2xl border border-hairline bg-card/60 px-4 text-[15.5px] text-ink outline-none placeholder:text-muted-foreground";

function Settings() {
  const business = useIsBusiness();
  const { tab } = Route.useSearch();
  const navigate = useNavigate();

  return (
    <div className="rise max-w-[1100px]">
      <header className="max-w-[560px]">
        <h1 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-tight">Settings</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
          {business
            ? "Northline Studio's profile, plan and the way Renda reaches you."
            : "Your profile, your plan, and the way Renda reaches you."}
        </p>
      </header>

      <div className="mt-8 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => navigate({ to: "/app/settings", search: { tab: t.id } })}
            data-active={tab === t.id}
            className="h-10.5 rounded-full bg-card px-5 text-[15px] font-medium text-muted-foreground shadow-[0_1px_4px_oklch(0_0_0/0.06)] transition-colors hover:text-ink data-[active=true]:bg-ink data-[active=true]:text-background"
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "profile" && <ProfileTab business={business} />}
        {tab === "plan" && <PlanTab business={business} />}
        {tab === "notifications" && <NotificationsTab business={business} />}
        {tab === "security" && <SecurityTab />}
        {tab === "help" && <HelpTab />}
      </div>
    </div>
  );
}

function ProfileTab({ business }: { business: boolean }) {
  const [form, setForm] = useState(
    business
      ? {
          name: "Northline Studio",
          contact: "Angels Adeyemi",
          email: "team@northlinestudio.ca",
          phone: "+1 (416) 555-0134",
          address: "212 Adelaide St W, Toronto, ON",
          detail: "Design and build studio · Incorporated in Ontario",
        }
      : {
          name: "Angels Adeyemi",
          contact: "Angels Adeyemi",
          email: "angels@renda.ca",
          phone: "+1 (613) 555-0182",
          address: "48 Florence St, Ottawa, ON",
          detail: "Born in Lagos · Moved to Canada in 2019",
        },
  );
  const rendaId = business ? "@northlinestudio" : "@angelsadeyemi";
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section className="panel max-w-[720px] p-7 lg:p-8">
      <div className="flex items-center gap-4">
        <span className="flex size-14 items-center justify-center rounded-full bg-ink font-display text-[18px] font-semibold text-background">
          {business ? "NS" : "AA"}
        </span>
        <div>
          <p className="text-[17px] font-semibold text-ink">{form.name}</p>
          <p className="mt-0.5 text-[14.5px] text-muted-foreground">{form.detail}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(rendaId).catch(() => undefined);
            toast.success(`Renda ID ${rendaId} copied`);
          }}
          className="ml-auto inline-flex h-10 items-center gap-2 rounded-full bg-secondary px-4 text-[14.5px] font-medium text-ink transition-colors hover:bg-accent"
        >
          <Copy className="size-4" strokeWidth={1.9} />
          {rendaId}
        </button>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <p className={fieldLabel}>{business ? "Business name" : "Full name"}</p>
          <input className={fieldCls} value={form.name} onChange={set("name")} />
        </div>
        <div className="space-y-2">
          <p className={fieldLabel}>{business ? "Main contact" : "Preferred name"}</p>
          <input className={fieldCls} value={form.contact} onChange={set("contact")} />
        </div>
        <div className="space-y-2">
          <p className={fieldLabel}>Email</p>
          <input className={fieldCls} value={form.email} onChange={set("email")} />
        </div>
        <div className="space-y-2">
          <p className={fieldLabel}>Phone</p>
          <input className={fieldCls} value={form.phone} onChange={set("phone")} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <p className={fieldLabel}>{business ? "Business address" : "Home address"}</p>
          <input className={fieldCls} value={form.address} onChange={set("address")} />
        </div>
      </div>
      <p className="mt-5 text-[14.5px] leading-relaxed text-muted-foreground">
        Email and phone changes are confirmed with a one-time code, and every change is recorded, the
        same rule your Renda Admin team works by.
      </p>
      <Button
        className="mt-6 h-11 rounded-full px-6"
        onClick={() => toast.success("Profile saved")}
      >
        Save profile
      </Button>
    </section>
  );
}

function PlanTab({ business }: { business: boolean }) {
  const plans = business
    ? [
        {
          id: "business",
          name: "Renda Business",
          price: "Free",
          note: "For teams getting started",
          features: ["SmartSpend and SmartReserve accounts", "3 team cards included", "Alfie categorisation and tax watch", "Interac and RenPay payments"],
        },
        {
          id: "business-plus",
          name: "Renda Business Plus",
          price: "CAD $19 / month",
          note: "For teams that live on cards",
          features: ["Unlimited team cards", "Receipt auto-freeze policies", "Alfie cash-flow forecasts", "Priority support"],
        },
      ]
    : [
        {
          id: "everyday",
          name: "Renda Everyday",
          price: "Free",
          note: "Everyday banking, no monthly fee",
          features: ["Smart Spend and Sense Save accounts", "RenPay, free and instant", "Alfie briefs and bill watch", "Virtual card included"],
        },
        {
          id: "plus",
          name: "Renda Plus",
          price: "CAD $8 / month",
          note: "More from Alfie, more from your money",
          features: ["2% cashback on card spend", "Alfie planning and goal coaching", "Physical card in your choice of colour", "Higher Sense Save rate"],
        },
      ];
  const [current, setCurrent] = useState(business ? "business" : "plus");

  return (
    <div className="grid max-w-[880px] gap-5 lg:grid-cols-2">
      {plans.map((pl) => {
        const active = current === pl.id;
        return (
          <section key={pl.id} className={`panel p-7 ${active ? "ring-2 ring-brand/40" : ""}`}>
            <p className="flex items-center gap-2 font-display text-[20px] font-semibold tracking-tight text-ink">
              {pl.name}
              {active && (
                <span className="rounded-full bg-brand/12 px-2.5 py-1 text-[12.5px] font-medium text-brand">
                  Current plan
                </span>
              )}
            </p>
            <p className="mt-2 text-[22px] font-semibold tabular-nums text-ink">{pl.price}</p>
            <p className="mt-1 text-[14.5px] text-muted-foreground">{pl.note}</p>
            <ul className="mt-5 space-y-2.5">
              {pl.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={2.2} />
                  {f}
                </li>
              ))}
            </ul>
            {!active && (
              <Button
                variant="outline"
                className="mt-6 h-10.5 rounded-full px-5"
                onClick={() => {
                  setCurrent(pl.id);
                  toast.success(`You are on ${pl.name} now, the change applies from your next billing date`);
                }}
              >
                Switch to {pl.name}
              </Button>
            )}
          </section>
        );
      })}
      <p className="max-w-[640px] text-[14.5px] leading-relaxed text-muted-foreground lg:col-span-2">
        Switching plans never touches your cards or accounts. A card you already hold stays active on
        whichever plan you move to.
      </p>
    </div>
  );
}

function NotificationsTab({ business }: { business: boolean }) {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    payments: true,
    alfie: true,
    cards: true,
    reminders: true,
    summary: true,
    product: false,
  });
  const rows: [string, string, string][] = [
    ["payments", "Payments and transfers", "Money in, money out, and anything that needs your approval."],
    ["alfie", "Alfie insights", "Briefs, forecasts and the things Alfie spots before you would."],
    ["cards", "Card activity", "New cards, freezes, near-limit warnings and missing receipts."],
    [
      "reminders",
      business ? "Tax and filing reminders" : "Bill reminders",
      business ? "GST/HST deadlines, payroll dates and reserve shortfalls." : "Bills coming due and anything not covered.",
    ],
    ["summary", "Monthly summary", "One calm email at month end. No noise in between."],
    ["product", "New Renda features", "Occasional notes about what is new. Off unless you want it."],
  ];
  return (
    <section className="panel max-w-[720px] p-7 lg:p-8">
      <div className="divide-y divide-hairline">
        {rows.map(([key, label, note]) => (
          <div key={key} className="flex items-center justify-between gap-5 py-4.5 first:pt-0 last:pb-0">
            <div>
              <p className="text-[15.5px] font-medium text-ink">{label}</p>
              <p className="mt-0.5 text-[14.5px] leading-relaxed text-muted-foreground">{note}</p>
            </div>
            <Switch
              checked={!!prefs[key]}
              onCheckedChange={(v) => {
                setPrefs((s) => ({ ...s, [key]: v }));
                toast.success(`${label} ${v ? "on" : "off"}`);
              }}
              aria-label={label}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function SecurityTab() {
  const [twoFactor, setTwoFactor] = useState(true);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [sessions, setSessions] = useState([
    { id: "s1", device: "This browser · Toronto", detail: "Active now", current: true },
    { id: "s2", device: "iPhone 16 · Renda app", detail: "Last used today, 8:42 AM", current: false },
    { id: "s3", device: "MacBook Pro · Renda Web", detail: "Last used 22 November", current: false },
  ]);

  return (
    <div className="max-w-[720px] space-y-6">
      <section className="panel p-7 lg:p-8">
        <p className="flex items-center gap-2 font-display text-[20px] font-semibold tracking-tight text-ink">
          <ShieldCheck className="size-5 text-brand" strokeWidth={1.9} /> Sign-in security
        </p>
        <div className="mt-5 flex items-center justify-between gap-5">
          <div>
            <p className="text-[15.5px] font-medium text-ink">Two-step verification</p>
            <p className="mt-0.5 text-[14.5px] leading-relaxed text-muted-foreground">
              A one-time code to your phone whenever you sign in on a new device.
            </p>
          </div>
          <Switch checked={twoFactor} onCheckedChange={setTwoFactor} aria-label="Two-step verification" />
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <p className={fieldLabel}>Current password</p>
            <Input type="password" value={currentPw} onChange={(e) => setCurrentPw(e.target.value)} className="h-11 rounded-2xl" />
          </div>
          <div className="space-y-2">
            <p className={fieldLabel}>New password</p>
            <Input type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} className="h-11 rounded-2xl" />
          </div>
        </div>
        <Button
          className="mt-5 h-10.5 rounded-full px-5"
          disabled={!currentPw || newPw.length < 8}
          onClick={() => {
            setCurrentPw("");
            setNewPw("");
            toast.success("Password updated, other sessions stay signed in");
          }}
        >
          Update password
        </Button>
        {newPw && newPw.length < 8 && (
          <p className="mt-2.5 text-[13.5px] text-muted-foreground">New password needs at least 8 characters.</p>
        )}
      </section>

      <section className="panel p-7 lg:p-8">
        <p className="font-display text-[20px] font-semibold tracking-tight text-ink">Active sessions</p>
        <div className="mt-4 divide-y divide-hairline">
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
              <div>
                <p className="text-[15.5px] font-medium text-ink">{s.device}</p>
                <p className="mt-0.5 text-[14.5px] text-muted-foreground">{s.detail}</p>
              </div>
              {!s.current && (
                <button
                  type="button"
                  onClick={() => {
                    setSessions((all) => all.filter((x) => x.id !== s.id));
                    toast.success("Session signed out");
                  }}
                  className="h-9 shrink-0 rounded-full bg-secondary px-4 text-[14px] font-medium text-ink transition-colors hover:bg-accent"
                >
                  Sign out
                </button>
              )}
            </div>
          ))}
        </div>
        <p className="mt-5 text-[14.5px] leading-relaxed text-muted-foreground">
          Worried about a card instead? Freezing takes effect instantly, from the card itself.{" "}
          <Link to="/app/cards" className="font-medium text-brand hover:underline">
            Go to Cards
          </Link>
        </p>
      </section>
    </div>
  );
}

const FAQS = [
  {
    q: "How does Alfie categorise my spending?",
    a: "Alfie reads the merchant, the amount and your history, then files each transaction with its reasoning and a confidence score. Anything it is unsure about waits in a review queue for you, and every confirmation teaches it the pattern.",
  },
  {
    q: "Is my money protected?",
    a: "Your money is protected. CDIC-eligible deposit protection through our sponsor bank, regulated FINTRAC MSB. Balances are held with the sponsor bank, never lent out by Renda directly.",
  },
  {
    q: "What does RenPay cost?",
    a: "Nothing. RenPay is instant and free between Renda users, and it cannot be cancelled or reversed once sent, so Alfie always shows you exactly who you are paying before you confirm.",
  },
  {
    q: "How do I reach a human?",
    a: "Use the form below, call 1-800-555-7363 (RENDA), or email support@renda.ca. A person replies within one business day, usually much faster.",
  },
];

function HelpTab() {
  const [openQ, setOpenQ] = useState<number | null>(0);
  const [topic, setTopic] = useState("Cards");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-[720px] space-y-6">
      <section className="panel p-7 lg:p-8">
        <p className="font-display text-[20px] font-semibold tracking-tight text-ink">Common questions</p>
        <div className="mt-4 divide-y divide-hairline">
          {FAQS.map((f, i) => (
            <div key={f.q} className="py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => setOpenQ((o) => (o === i ? null : i))}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="text-[15.5px] font-medium text-ink">{f.q}</span>
                <ChevronDown
                  className={`size-4 shrink-0 text-muted-foreground transition-transform duration-300 ${openQ === i ? "rotate-180" : ""}`}
                  strokeWidth={2}
                />
              </button>
              {openQ === i && (
                <p className="mt-2.5 max-w-[600px] text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="panel p-7 lg:p-8">
        <p className="flex items-center gap-2 font-display text-[20px] font-semibold tracking-tight text-ink">
          <Sparkles className="size-4.5 text-brand" strokeWidth={1.9} /> Message support
        </p>
        {sent ? (
          <p className="mt-4 rounded-2xl bg-brand-soft px-5 py-4 text-[15px] leading-relaxed text-ink">
            Sent. A person (not Alfie) will reply to your email within one business day. Your reference is
            RW-2481.
          </p>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="space-y-2">
              <p className={fieldLabel}>Topic</p>
              <Select value={topic} onValueChange={setTopic}>
                <SelectTrigger className="h-11 rounded-2xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Cards", "Payments", "Alfie", "Taxes and books", "Something else"].map((o) => (
                    <SelectItem key={o} value={o}>{o}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <p className={fieldLabel}>What happened?</p>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you were doing and what you expected…"
                className="min-h-[110px] rounded-2xl"
              />
            </div>
            <Button
              className="h-11 rounded-full px-6"
              disabled={!message.trim()}
              onClick={() => setSent(true)}
            >
              Send to support
            </Button>
          </div>
        )}
        <p className="mt-6 border-t border-hairline pt-5 text-[14.5px] leading-relaxed text-muted-foreground">
          Prefer to talk? 1-800-555-7363, Monday to Friday, 8 AM to 8 PM Eastern. Email any time at
          support@renda.ca.
        </p>
      </section>
    </div>
  );
}
