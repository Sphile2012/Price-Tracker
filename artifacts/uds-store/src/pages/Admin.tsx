import { useState, useEffect } from "react";
import { ADMIN_PASSWORD } from "@/config/admin";
import { Eye, EyeOff, ShoppingBag, Users, TrendingUp, Clock, Trash2, Home, MapPin, ChevronDown, ChevronUp, Download, Megaphone, Plus, Calendar } from "lucide-react";

function toCSV(headers: string[], rows: (string | number)[][]): string {
  const escape = (v: string | number) => {
    const s = String(v ?? "").replace(/"/g, '""');
    return /[",\n\r]/.test(s) ? `"${s}"` : s;
  };
  return [headers, ...rows].map((r) => r.map(escape).join(",")).join("\n");
}

function downloadCSV(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

interface OrderItem { name: string; size: string; qty: number; price: number; }
interface Order {
  ref: string; customer: string; email: string; cell: string;
  deliveryMethod: "home" | "paxi"; deliveryInfo: string;
  items: OrderItem[]; total: number; placedAt: string; status: string;
}
interface Member {
  full_name: string; student_number: string; email: string; cell: string;
  degree: string; year: string; how: string; submittedAt: string;
}
export interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: "event" | "news" | "update";
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  pending:  "#D4941A",
  paid:     "#1E3A78",
  shipped:  "#22c55e",
  complete: "#6b7280",
};

const STATUSES = ["pending", "paid", "shipped", "complete"];

const TYPE_COLORS: Record<string, string> = {
  event:  "#D4941A",
  news:   "#1E3A78",
  update: "#B8232A",
};

const emptyForm = { title: "", description: "", date: "", type: "event" as Announcement["type"] };

export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("uds-admin") === "1");
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState(false);

  const [tab, setTab] = useState<"orders" | "members" | "announcements">("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!authed) return;
    setOrders(JSON.parse(localStorage.getItem("uds-orders") || "[]"));
    setMembers(JSON.parse(localStorage.getItem("uds-join-submissions") || "[]"));
    setAnnouncements(JSON.parse(localStorage.getItem("uds-announcements") || "[]"));
  }, [authed]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem("uds-admin", "1");
      setAuthed(true);
    } else {
      setPwError(true);
      setTimeout(() => setPwError(false), 1500);
    }
  };

  const updateStatus = (ref: string, status: string) => {
    const updated = orders.map((o) => o.ref === ref ? { ...o, status } : o);
    setOrders(updated);
    localStorage.setItem("uds-orders", JSON.stringify(updated));
  };

  const deleteOrder = (ref: string) => {
    const updated = orders.filter((o) => o.ref !== ref);
    setOrders(updated);
    localStorage.setItem("uds-orders", JSON.stringify(updated));
  };

  const deleteMember = (email: string, submittedAt: string) => {
    const updated = members.filter((m) => !(m.email === email && m.submittedAt === submittedAt));
    setMembers(updated);
    localStorage.setItem("uds-join-submissions", JSON.stringify(updated));
  };

  const addAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) { setFormError("Title is required."); return; }
    if (!form.date) { setFormError("Date is required."); return; }
    setFormError("");
    const next: Announcement = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      description: form.description.trim(),
      date: form.date,
      type: form.type,
      createdAt: new Date().toISOString(),
    };
    const updated = [next, ...announcements];
    setAnnouncements(updated);
    localStorage.setItem("uds-announcements", JSON.stringify(updated));
    setForm(emptyForm);
  };

  const deleteAnnouncement = (id: string) => {
    const updated = announcements.filter((a) => a.id !== id);
    setAnnouncements(updated);
    localStorage.setItem("uds-announcements", JSON.stringify(updated));
  };

  const exportOrders = () => {
    const headers = ["Order Ref", "Date", "Customer", "Email", "Cell", "Delivery", "Delivery Info", "Items", "Total", "Status"];
    const rows = orders.map((o) => [
      o.ref,
      new Date(o.placedAt).toLocaleDateString("en-ZA"),
      o.customer, o.email, o.cell,
      o.deliveryMethod === "paxi" ? "Paxi" : "Home Delivery",
      o.deliveryInfo,
      o.items.map((i) => `${i.name} ${i.size} x${i.qty}`).join("; "),
      o.total,
      o.status,
    ]);
    downloadCSV(`uds-orders-${new Date().toISOString().slice(0,10)}.csv`, toCSV(headers, rows));
  };

  const exportMembers = () => {
    const headers = ["Full Name", "Student Number", "Email", "Cell", "Degree", "Year of Study", "How They Heard", "Submitted"];
    const rows = members.map((m) => [
      m.full_name, m.student_number, m.email, m.cell || "",
      m.degree, m.year, m.how || "",
      new Date(m.submittedAt).toLocaleDateString("en-ZA"),
    ]);
    downloadCSV(`uds-members-${new Date().toISOString().slice(0,10)}.csv`, toCSV(headers, rows));
  };

  if (!authed) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[80vh] px-4">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <p className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: "#D4941A" }}>UDS Admin</p>
            <h1 className="font-display text-4xl font-bold uppercase tracking-tighter">Dashboard</h1>
          </div>
          <form onSubmit={login} className="space-y-4">
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Password"
                autoFocus
                className={`w-full bg-background border px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none pr-12 transition-colors ${pwError ? "border-red-500" : "border-border focus:border-uds-blue"}`}
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {pwError && <p className="font-mono text-xs text-red-400 uppercase tracking-widest">Incorrect password</p>}
            <button type="submit" className="w-full font-display uppercase tracking-widest font-bold py-3 text-white" style={{ background: "#2563eb" }}>
              Enter
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "pending").length;

  return (
    <div className="w-full min-h-screen bg-background py-10">
      <div className="container mx-auto px-4 max-w-6xl">

        {/* header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: "#D4941A" }}>UDS Admin</p>
            <h1 className="font-display text-4xl font-bold uppercase tracking-tighter">Dashboard</h1>
          </div>
          <button
            onClick={() => { sessionStorage.removeItem("uds-admin"); setAuthed(false); }}
            className="font-mono text-xs uppercase tracking-widest text-white/30 hover:text-white transition-colors border border-border px-4 py-2"
          >
            Sign Out
          </button>
        </div>

        {/* stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: ShoppingBag, label: "Total Orders",   value: orders.length,                color: "#D4941A" },
            { icon: TrendingUp,  label: "Revenue (EFT)",  value: `R${totalRevenue.toFixed(2)}`, color: "#1E3A78" },
            { icon: Clock,       label: "Pending",        value: pending,                      color: "#D4941A" },
            { icon: Users,       label: "Members",        value: members.length,               color: "#B8232A" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="border border-border bg-secondary/10 p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-xs uppercase tracking-widest text-white/40">{label}</p>
                <Icon className="w-4 h-4" style={{ color }} />
              </div>
              <p className="font-display font-black text-2xl text-white">{value}</p>
            </div>
          ))}
        </div>

        {/* tabs */}
        <div className="flex items-center justify-between border-b border-border mb-8">
          <div className="flex gap-0">
            {(["orders", "members", "announcements"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`font-display uppercase tracking-widest text-sm px-6 py-3 border-b-2 transition-colors ${
                  tab === t ? "border-uds-blue text-white" : "border-transparent text-white/40 hover:text-white/70"
                }`}
                style={tab === t ? { borderColor: "#2563eb" } : {}}
              >
                {t === "orders"
                  ? `Orders (${orders.length})`
                  : t === "members"
                  ? `Members (${members.length})`
                  : `Announcements (${announcements.length})`}
              </button>
            ))}
          </div>
          {tab !== "announcements" && (
            <button
              onClick={tab === "orders" ? exportOrders : exportMembers}
              disabled={tab === "orders" ? orders.length === 0 : members.length === 0}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-4 py-2 border border-border text-white/50 hover:text-white hover:border-white/30 disabled:opacity-25 disabled:cursor-not-allowed transition-colors mb-0.5"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          )}
        </div>

        {/* ── ORDERS ── */}
        {tab === "orders" && (
          <div className="space-y-3">
            {orders.length === 0 && (
              <div className="text-center py-20 font-mono text-white/30 text-sm">No orders yet.</div>
            )}
            {orders.map((order) => (
              <div key={order.ref} className="border border-border bg-secondary/10">
                <div className="flex items-center gap-4 px-5 py-4 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-mono text-xs font-bold text-white tracking-widest">{order.ref}</span>
                      <span
                        className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5"
                        style={{ background: STATUS_COLORS[order.status] ?? "#555", color: "#000" }}
                      >
                        {order.status}
                      </span>
                      {order.deliveryMethod === "paxi"
                        ? <span className="flex items-center gap-1 font-mono text-[10px] text-white/40"><MapPin className="w-3 h-3" />Paxi</span>
                        : <span className="flex items-center gap-1 font-mono text-[10px] text-white/40"><Home className="w-3 h-3" />Home</span>
                      }
                    </div>
                    <p className="font-display font-bold text-sm mt-1">{order.customer}</p>
                    <p className="font-mono text-xs text-white/40">{order.email} · {order.cell}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-mono font-bold text-sm" style={{ color: "#D4941A" }}>R{order.total.toFixed(2)}</p>
                    <p className="font-mono text-[10px] text-white/30">{new Date(order.placedAt).toLocaleDateString("en-ZA")}</p>
                  </div>

                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.ref, e.target.value)}
                    className="bg-background border border-border font-mono text-xs text-white px-3 py-2 focus:outline-none focus:border-uds-gold cursor-pointer"
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>

                  <button
                    onClick={() => setExpanded(expanded === order.ref ? null : order.ref)}
                    className="text-white/30 hover:text-white transition-colors"
                  >
                    {expanded === order.ref ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  <button onClick={() => deleteOrder(order.ref)} className="text-white/20 hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {expanded === order.ref && (
                  <div className="border-t border-border px-5 py-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-white/30 mb-3">Items</p>
                      <div className="space-y-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between font-mono text-xs">
                            <span className="text-white/70">{item.name} — {item.size} × {item.qty}</span>
                            <span style={{ color: "#D4941A" }}>R{(item.price * item.qty).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-white/30 mb-3">Delivery</p>
                      <p className="font-mono text-xs text-white/60 leading-relaxed">{order.deliveryInfo}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── MEMBERS ── */}
        {tab === "members" && (
          <div className="space-y-3">
            {members.length === 0 && (
              <div className="text-center py-20 font-mono text-white/30 text-sm">No applications yet.</div>
            )}
            {members.map((m, i) => (
              <div key={i} className="border border-border bg-secondary/10">
                <div className="flex items-center gap-4 px-5 py-4 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-sm">{m.full_name}</p>
                    <p className="font-mono text-xs text-white/40">{m.email} · {m.cell || "—"}</p>
                    <p className="font-mono text-xs text-white/30 mt-0.5">{m.degree} · {m.year}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-xs text-white/40">{m.student_number}</p>
                    <p className="font-mono text-[10px] text-white/25">{new Date(m.submittedAt).toLocaleDateString("en-ZA")}</p>
                  </div>
                  {m.how && (
                    <div className="w-full border-t border-border pt-3 mt-1">
                      <p className="font-mono text-xs text-white/30 uppercase tracking-widest mb-1">How they heard</p>
                      <p className="font-mono text-xs text-white/50">{m.how}</p>
                    </div>
                  )}
                  <button onClick={() => deleteMember(m.email, m.submittedAt)} className="text-white/20 hover:text-red-400 transition-colors shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── ANNOUNCEMENTS ── */}
        {tab === "announcements" && (
          <div className="space-y-8">

            {/* create form */}
            <div className="border border-border bg-secondary/10 p-6">
              <div className="flex items-center gap-2 mb-5">
                <Plus className="w-4 h-4" style={{ color: "#D4941A" }} />
                <p className="font-display uppercase tracking-widest text-sm font-bold text-white">New Announcement</p>
              </div>
              <form onSubmit={addAnnouncement} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Title *"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="md:col-span-2 bg-background border border-border px-4 py-2.5 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/40"
                  />
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as Announcement["type"] })}
                    className="bg-background border border-border font-mono text-sm text-white px-4 py-2.5 focus:outline-none focus:border-white/40 cursor-pointer"
                  >
                    <option value="event">Event</option>
                    <option value="news">News</option>
                    <option value="update">Update</option>
                  </select>
                </div>
                <textarea
                  placeholder="Description (optional)"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  className="w-full bg-background border border-border px-4 py-2.5 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 resize-none"
                />
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-white/30" />
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="bg-background border border-border px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-white/40"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center gap-2 font-display uppercase tracking-widest text-sm font-bold px-6 py-2.5 text-black"
                    style={{ background: "#D4941A" }}
                  >
                    <Megaphone className="w-4 h-4" />
                    Post Announcement
                  </button>
                </div>
                {formError && <p className="font-mono text-xs text-red-400 uppercase tracking-widest">{formError}</p>}
              </form>
            </div>

            {/* list */}
            {announcements.length === 0 && (
              <div className="text-center py-16 font-mono text-white/30 text-sm">No announcements yet. Create one above.</div>
            )}
            <div className="space-y-3">
              {announcements.map((a) => (
                <div key={a.id} className="border border-border bg-secondary/10 px-5 py-4 flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <span
                        className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 font-bold"
                        style={{ background: TYPE_COLORS[a.type] ?? "#555", color: "#fff" }}
                      >
                        {a.type}
                      </span>
                      <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
                        {new Date(a.date).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}
                      </span>
                    </div>
                    <p className="font-display font-bold text-white text-sm">{a.title}</p>
                    {a.description && (
                      <p className="font-mono text-xs text-white/50 mt-1 leading-relaxed">{a.description}</p>
                    )}
                    <p className="font-mono text-[10px] text-white/20 mt-2">
                      Posted {new Date(a.createdAt).toLocaleDateString("en-ZA")}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0 items-end">
                    <button
                      onClick={() => {
                        const text = `📢 *${a.title}*\n📅 ${new Date(a.date).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}\n\n${a.description || ""}\n\n— UDS | Unisa Developer Society`;
                        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
                      }}
                      className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest font-bold py-1.5 px-3 transition-colors whitespace-nowrap"
                      style={{ background: "#25D36615", border: "1px solid #25D36630", color: "#25D366" }}
                      title="Share on WhatsApp"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 shrink-0">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Share
                    </button>
                    <button onClick={() => deleteAnnouncement(a.id)} className="text-white/20 hover:text-red-400 transition-colors mt-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
