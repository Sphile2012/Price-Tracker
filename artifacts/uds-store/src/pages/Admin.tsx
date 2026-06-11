import { useState, useEffect } from "react";
import { ADMIN_PASSWORD } from "@/config/admin";
import { Eye, EyeOff, ShoppingBag, Users, TrendingUp, Clock, Trash2, Home, MapPin, ChevronDown, ChevronUp, Download } from "lucide-react";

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

const STATUS_COLORS: Record<string, string> = {
  pending:  "#D4941A",
  paid:     "#1E3A78",
  shipped:  "#22c55e",
  complete: "#6b7280",
};

const STATUSES = ["pending", "paid", "shipped", "complete"];

export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("uds-admin") === "1");
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState(false);

  const [tab, setTab] = useState<"orders" | "members">("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!authed) return;
    setOrders(JSON.parse(localStorage.getItem("uds-orders") || "[]"));
    setMembers(JSON.parse(localStorage.getItem("uds-join-submissions") || "[]"));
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
  const shipped = orders.filter((o) => o.status === "shipped").length;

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
            { icon: ShoppingBag, label: "Total Orders",  value: orders.length,            color: "#D4941A" },
            { icon: TrendingUp,  label: "Revenue (EFT)", value: `R${totalRevenue.toFixed(2)}`, color: "#1E3A78" },
            { icon: Clock,       label: "Pending",       value: pending,                  color: "#D4941A" },
            { icon: Users,       label: "Members",       value: members.length,           color: "#B8232A" },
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
            {(["orders", "members"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`font-display uppercase tracking-widest text-sm px-6 py-3 border-b-2 transition-colors ${
                  tab === t ? "border-uds-blue text-white" : "border-transparent text-white/40 hover:text-white/70"
                }`}
                style={tab === t ? { borderColor: "#2563eb" } : {}}
              >
                {t === "orders" ? `Orders (${orders.length})` : `Members (${members.length})`}
              </button>
            ))}
          </div>
          <button
            onClick={tab === "orders" ? exportOrders : exportMembers}
            disabled={tab === "orders" ? orders.length === 0 : members.length === 0}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-4 py-2 border border-border text-white/50 hover:text-white hover:border-white/30 disabled:opacity-25 disabled:cursor-not-allowed transition-colors mb-0.5"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>

        {/* ── ORDERS ── */}
        {tab === "orders" && (
          <div className="space-y-3">
            {orders.length === 0 && (
              <div className="text-center py-20 font-mono text-white/30 text-sm">No orders yet.</div>
            )}
            {orders.map((order) => (
              <div key={order.ref} className="border border-border bg-secondary/10">
                {/* row */}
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

                  {/* status dropdown */}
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

                {/* expanded details */}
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

      </div>
    </div>
  );
}
