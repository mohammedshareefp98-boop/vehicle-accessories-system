import { useState } from "react";

// ─── VEHICLE CATALOG ──────────────────────────────────────────────────────────
const VEHICLE_CATALOG = [
  {
    brand: "Yamaha", models: [
      { name: "RayZR", variants: ["Street Rally", "Hybrid", "Standard"], colors: ["Metallic Blue", "Matte Black", "Red Streak", "Pearl White", "Racing Cyan"] },
      { name: "FZ-S", variants: ["V3.0 FI", "V3.0 FI Deluxe"], colors: ["Metallic Black", "Matt Blue", "Dark Matte Green", "Sports Red"] },
      { name: "MT-15", variants: ["V2.0", "Monster Edition"], colors: ["Metallic Red", "Cyan Storm", "Ice Fluo Vermillion", "Dark Matte Blue"] },
      { name: "Fascino 125", variants: ["Fi Hybrid", "Fi Hybrid Limited"], colors: ["Metallic Cyan", "Pearl White", "Matte Black", "Pastel Pink"] },
      { name: "R15 V4", variants: ["Standard", "M"], colors: ["Metallic Red", "Metallic Blue", "Dark Knight", "Racing Blue"] },
      { name: "Aerox 155", variants: ["Standard", "Version S"], colors: ["Metallic Black", "Cyan", "Matte White"] },
    ]
  },
  {
    brand: "Honda", models: [
      { name: "Activa 6G", variants: ["Standard", "Deluxe"], colors: ["Pearl Shining Black", "Midnight Blue", "Pearl Amazing White", "Decent Red"] },
      { name: "SP 125", variants: ["Drum", "Disc"], colors: ["Pearl Amazing White", "Matte Steel Black", "Athletic Blue"] },
    ]
  },
  {
    brand: "TVS", models: [
      { name: "Jupiter 125", variants: ["Standard", "ZX", "Classic"], colors: ["Starlight Blue", "Titanium Grey", "Walnut Brown", "White"] },
      { name: "Apache RTR 160", variants: ["2V", "4V"], colors: ["Matte Red", "Black", "Race Edition Blue"] },
    ]
  },
  {
    brand: "Bajaj", models: [
      { name: "Pulsar 150", variants: ["Standard", "Neon"], colors: ["Black", "Blue", "Red"] },
      { name: "Pulsar NS200", variants: ["Standard", "ABS"], colors: ["Burnt Red", "Mirage White", "Ebony Black"] },
    ]
  },
];

// ─── ACCESSORIES ──────────────────────────────────────────────────────────────
const ACCESSORIES_MASTER = [
  // Interior
  { id: "a1",  name: "Seat Cover",       code: "SC001", category: "Interior",    brand: "Auto Pro",   cost: 350, price: 599,  stock: 48, minStock: 10, icon: "🪑" },
  { id: "a2",  name: "Floor Mat",        code: "FM001", category: "Interior",    brand: "Auto Pro",   cost: 200, price: 349,  stock: 35, minStock: 10, icon: "🟫" },
  { id: "a10", name: "Steering Cover",   code: "STC01", category: "Interior",    brand: "GripPro",    cost: 200, price: 349,  stock: 28, minStock: 8,  icon: "🎡" },
  // Exterior
  { id: "a3",  name: "Crash Guard",      code: "CG001", category: "Exterior",    brand: "MotoShield", cost: 450, price: 799,  stock: 22, minStock: 5,  icon: "🛡️" },
  { id: "a6",  name: "Mud Flap",         code: "MF001", category: "Exterior",    brand: "DirtShield", cost: 120, price: 199,  stock: 7,  minStock: 10, icon: "💧" },
  { id: "a9",  name: "Door Visor",       code: "DV001", category: "Exterior",    brand: "RainGuard",  cost: 320, price: 549,  stock: 3,  minStock: 5,  icon: "🔲" },
  { id: "a11", name: "Saree Guard",      code: "SG001", category: "Exterior",    brand: "SafeRide",   cost: 180, price: 299,  stock: 30, minStock: 8,  icon: "🔗" },
  { id: "a12", name: "Chain Cover",      code: "CC001", category: "Exterior",    brand: "MotoShield", cost: 220, price: 379,  stock: 18, minStock: 5,  icon: "⛓️" },
  // Comfort
  { id: "a4",  name: "Foot Rest",        code: "FR001", category: "Comfort",     brand: "RidePlus",   cost: 180, price: 299,  stock: 41, minStock: 8,  icon: "🦶" },
  { id: "a8",  name: "Car Perfume",      code: "CP001", category: "Comfort",     brand: "FreshRide",  cost: 80,  price: 149,  stock: 90, minStock: 20, icon: "🌸" },
  { id: "a13", name: "Windshield",       code: "WS001", category: "Comfort",     brand: "AirShield",  cost: 550, price: 899,  stock: 12, minStock: 4,  icon: "🌬️" },
  // Accessories
  { id: "a5",  name: "Mobile Holder",    code: "MH001", category: "Accessory",   brand: "TechGrip",   cost: 150, price: 249,  stock: 60, minStock: 15, icon: "📱" },
  { id: "a14", name: "USB Charger Port", code: "UC001", category: "Accessory",   brand: "TechGrip",   cost: 120, price: 199,  stock: 45, minStock: 10, icon: "🔌" },
  { id: "a15", name: "Alarm System",     code: "AS001", category: "Accessory",   brand: "SecureRide", cost: 600, price: 999,  stock: 20, minStock: 5,  icon: "🔔" },
  // Storage
  { id: "a7",  name: "Side Box",         code: "SB001", category: "Storage",     brand: "CargoMax",   cost: 800, price: 1299, stock: 15, minStock: 5,  icon: "📦" },
  { id: "a16", name: "Top Box",          code: "TB001", category: "Storage",     brand: "CargoMax",   cost: 950, price: 1599, stock: 8,  minStock: 3,  icon: "🗳️" },
  // Customization
  { id: "a17", name: "Monogram / Decal", code: "MD001", category: "Customization", brand: "StyleMoto", cost: 150, price: 299,  stock: 100, minStock: 20, icon: "✨" },
  { id: "a18", name: "Custom Sticker Kit",code:"SK001", category: "Customization", brand: "StyleMoto", cost: 200, price: 349,  stock: 80, minStock: 15, icon: "🎨" },
  { id: "a19", name: "LED Strip Lights", code: "LS001", category: "Customization", brand: "GlowRide",  cost: 300, price: 499,  stock: 35, minStock: 8,  icon: "💡" },
  { id: "a20", name: "Handlebar Grips",  code: "HG001", category: "Customization", brand: "GripStyle", cost: 180, price: 299,  stock: 42, minStock: 10, icon: "🖐️" },
  { id: "a21", name: "Body Cover",       code: "BC001", category: "Customization", brand: "ProCover",  cost: 400, price: 699,  stock: 25, minStock: 6,  icon: "🧥" },
  { id: "a22", name: "Silencer Guard",   code: "SGD01", category: "Customization", brand: "HeatShield",cost: 250, price: 399,  stock: 20, minStock: 5,  icon: "🔥" },
];

const CATEGORIES = ["All", "Interior", "Exterior", "Comfort", "Accessory", "Storage", "Customization"];

const INIT_CUSTOMERS = [
  { id: "c1", name: "Shareef", mobile: "9847123456", vehicle: "Yamaha RayZR", variant: "Street Rally", color: "Metallic Blue", vehicleNo: "KL 10 AB 1234", createdAt: "2025-06-15" },
  { id: "c2", name: "Rahman",  mobile: "9876543210", vehicle: "Yamaha FZ-S",  variant: "V3.0 FI",      color: "Matt Blue",      vehicleNo: "KL 11 CD 5678", createdAt: "2025-06-16" },
  { id: "c3", name: "Faisal",  mobile: "9988776655", vehicle: "Yamaha MT-15", variant: "V2.0",         color: "Cyan Storm",     vehicleNo: "KL 12 EF 9012", createdAt: "2025-06-17" },
];

const INIT_ALLOCATIONS = [
  {
    id: "al1", customerId: "c1", customerName: "Shareef", vehicle: "Yamaha RayZR", variant: "Street Rally", color: "Metallic Blue", vehicleNo: "KL 10 AB 1234",
    accessories: [
      { id: "a1", name: "Seat Cover", icon: "🪑", category: "Interior", price: 599, installed: true, tallyEntered: true },
      { id: "a3", name: "Crash Guard", icon: "🛡️", category: "Exterior", price: 799, installed: true, tallyEntered: false },
      { id: "a2", name: "Floor Mat", icon: "🟫", category: "Interior", price: 349, installed: false, tallyEntered: false },
      { id: "a17", name: "Monogram / Decal", icon: "✨", category: "Customization", price: 299, installed: false, tallyEntered: false },
    ],
    status: "pending", allocatedBy: "Sales", allocatedAt: "2025-06-17 10:00 AM",
  },
  {
    id: "al2", customerId: "c2", customerName: "Rahman", vehicle: "Yamaha FZ-S", variant: "V3.0 FI", color: "Matt Blue", vehicleNo: "KL 11 CD 5678",
    accessories: [
      { id: "a1", name: "Seat Cover", icon: "🪑", category: "Interior", price: 599, installed: true, tallyEntered: true },
      { id: "a2", name: "Floor Mat", icon: "🟫", category: "Interior", price: 349, installed: true, tallyEntered: true },
      { id: "a19", name: "LED Strip Lights", icon: "💡", category: "Customization", price: 499, installed: true, tallyEntered: false },
    ],
    status: "completed", allocatedBy: "PDI", allocatedAt: "2025-06-16 09:30 AM",
  },
];

const INIT_NOTIFICATIONS = [
  { id: "n1", message: "Seat Cover installed for Shareef (RayZR)", time: "10:30 AM", read: false, type: "install" },
  { id: "n2", message: "Crash Guard installed for Shareef (RayZR)", time: "10:45 AM", read: false, type: "install" },
  { id: "n3", message: "⚠️ Low Stock: Door Visor (3 left)", time: "11:00 AM", read: false, type: "stock" },
  { id: "n4", message: "All accessories done for Rahman – Tally Pending", time: "11:15 AM", read: true, type: "tally" },
];

// ─── UI PRIMITIVES ────────────────────────────────────────────────────────────
const Badge = ({ children, color = "#2563EB" }) => (
  <span style={{ background: color + "22", color, border: `1px solid ${color}44` }}
    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap">
    {children}
  </span>
);

const Card = ({ children, className = "", onClick, style = {} }) => (
  <div onClick={onClick}
    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", ...style }}
    className={`rounded-2xl p-4 ${onClick ? "cursor-pointer hover:bg-white/5 active:scale-[0.99] transition-all" : ""} ${className}`}>
    {children}
  </div>
);

const Btn = ({ children, onClick, color = "#2563EB", outline = false, small = false, disabled = false, className = "" }) => (
  <button onClick={onClick} disabled={disabled}
    style={outline
      ? { border: `1.5px solid ${color}`, color, background: "transparent" }
      : { background: disabled ? "#2a2a3a" : color, color: disabled ? "#555" : "#fff", border: "none" }}
    className={`${small ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm"} rounded-xl font-semibold transition-all hover:opacity-90 active:scale-95 disabled:cursor-not-allowed ${className}`}>
    {children}
  </button>
);

const Input = ({ label, value, onChange, placeholder, type = "text", required }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-xs text-gray-400 font-medium">{label}{required && <span className="text-red-400 ml-1">*</span>}</label>}
    <input value={value} onChange={e => onChange(e.target.value)} type={type} placeholder={placeholder}
      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" }}
      className="rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 placeholder-gray-600 w-full" />
  </div>
);

const Sel = ({ label, value, onChange, options }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-xs text-gray-400 font-medium">{label}</label>}
    <select value={value} onChange={e => onChange(e.target.value)}
      style={{ background: "#12122a", border: "1px solid rgba(255,255,255,0.1)", color: value ? "#fff" : "#6B7280" }}
      className="rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 w-full">
      {options.map(o => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
    </select>
  </div>
);

const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl p-5 max-h-[92vh] overflow-y-auto"
        style={{ background: "#0e0e22", border: "1px solid rgba(255,255,255,0.12)" }}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-white">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 text-xl">×</button>
        </div>
        {children}
      </div>
    </div>
  );
};

const StatusPill = ({ status }) => {
  const map = { pending: ["#F59E0B", "⏳ PENDING"], completed: ["#22C55E", "✅ COMPLETED"] };
  const [color, label] = map[status] || ["#6B7280", status.toUpperCase()];
  return <Badge color={color}>{label}</Badge>;
};

const BottomNav = ({ tabs, active, setActive, color }) => (
  <div className="fixed bottom-0 left-0 right-0 flex z-40"
    style={{ background: "rgba(8,8,26,0.98)", backdropFilter: "blur(16px)", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
    {tabs.map(t => (
      <button key={t.id} onClick={() => setActive(t.id)}
        className="flex-1 py-3 flex flex-col items-center gap-0.5 transition-all"
        style={{ color: active === t.id ? color : "#4B5563" }}>
        <span className="text-lg leading-none">{t.icon}</span>
        <span className="text-[10px] font-semibold mt-0.5">{t.label}</span>
        {t.badge > 0 && (
          <span className="absolute top-1 text-[9px] font-bold px-1 rounded-full" style={{ background: color, color: "#fff" }}>{t.badge}</span>
        )}
      </button>
    ))}
  </div>
);

// ─── VEHICLE PICKER ───────────────────────────────────────────────────────────
function VehiclePicker({ value, onChange }) {
  const [brand, setBrand] = useState(value?.brand || "");
  const [model, setModel] = useState(value?.model || "");
  const [variant, setVariant] = useState(value?.variant || "");
  const [color, setColor] = useState(value?.color || "");

  const brandData = VEHICLE_CATALOG.find(b => b.brand === brand);
  const modelData = brandData?.models.find(m => m.name === model);

  const emit = (b, mo, va, co) => {
    if (b && mo && va && co) onChange({ brand: b, model: mo, variant: va, color: co, display: `${b} ${mo}` });
  };

  return (
    <div className="space-y-3">
      <Sel label="Brand" value={brand} onChange={v => { setBrand(v); setModel(""); setVariant(""); setColor(""); emit(v, "", "", ""); }}
        options={[{ value: "", label: "Select Brand" }, ...VEHICLE_CATALOG.map(b => b.brand)]} />
      {brand && (
        <Sel label="Model" value={model} onChange={v => { setModel(v); setVariant(""); setColor(""); emit(brand, v, "", ""); }}
          options={[{ value: "", label: "Select Model" }, ...(brandData?.models.map(m => m.name) || [])]} />
      )}
      {model && (
        <Sel label="Variant" value={variant} onChange={v => { setVariant(v); emit(brand, model, v, color); }}
          options={[{ value: "", label: "Select Variant" }, ...(modelData?.variants || [])]} />
      )}
      {model && (
        <div>
          <label className="text-xs text-gray-400 font-medium block mb-1.5">Color</label>
          <div className="flex flex-wrap gap-2">
            {(modelData?.colors || []).map(c => (
              <button key={c} onClick={() => { setColor(c); emit(brand, model, variant, c); }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                style={color === c
                  ? { background: "#2563EB", color: "#fff", border: "2px solid #60A5FA" }
                  : { background: "rgba(255,255,255,0.05)", color: "#9CA3AF", border: "1px solid rgba(255,255,255,0.1)" }}>
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
      {value?.display && (
        <div className="rounded-xl p-3 mt-1" style={{ background: "#2563EB11", border: "1px solid #2563EB33" }}>
          <p className="text-xs text-blue-400 font-semibold">Selected Vehicle</p>
          <p className="text-sm text-white font-bold mt-0.5">{value.display} – {value.variant}</p>
          <p className="text-xs text-gray-400">🎨 {value.color}</p>
        </div>
      )}
    </div>
  );
}

// ─── ACCESSORY PICKER ─────────────────────────────────────────────────────────
function AccessoryPicker({ accessories, selected, onToggle, totalLabel = "Submit" }) {
  const [catFilter, setCatFilter] = useState("All");
  const filtered = catFilter === "All" ? accessories : accessories.filter(a => a.category === catFilter);
  const selectedCount = Object.values(selected).filter(Boolean).length;
  const totalPrice = accessories.filter(a => selected[a.id]).reduce((s, a) => s + a.price, 0);

  return (
    <div>
      {/* Category tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 no-scrollbar">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCatFilter(c)}
            className="px-3 py-1 rounded-lg text-xs font-semibold flex-shrink-0 transition-all"
            style={catFilter === c ? { background: "#2563EB", color: "#fff" } : { background: "rgba(255,255,255,0.06)", color: "#6B7280" }}>
            {c === "Customization" ? "🎨 Custom" : c}
          </button>
        ))}
      </div>

      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
        {filtered.map(a => {
          const isSelected = !!selected[a.id];
          const isLow = a.stock <= a.minStock;
          return (
            <button key={a.id} onClick={() => a.stock > 0 && onToggle(a.id)}
              disabled={a.stock === 0}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all"
              style={{
                background: isSelected ? "#2563EB18" : "rgba(255,255,255,0.03)",
                border: `1px solid ${isSelected ? "#2563EB55" : "rgba(255,255,255,0.07)"}`,
                opacity: a.stock === 0 ? 0.4 : 1
              }}>
              <span className="text-xl w-7 text-center flex-shrink-0">{a.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{a.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-gray-500">{a.category}</span>
                  <span className={`text-xs ${isLow ? "text-red-400" : "text-gray-500"}`}>· Stock: {a.stock}{isLow ? " ⚠️" : ""}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-bold text-blue-400">₹{a.price}</p>
                <div className={`w-5 h-5 rounded mt-1 ml-auto flex items-center justify-center ${isSelected ? "bg-blue-600" : "bg-gray-700"}`}>
                  {isSelected && <span className="text-white text-xs font-bold">✓</span>}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selectedCount > 0 && (
        <div className="mt-3 p-3 rounded-xl flex items-center justify-between"
          style={{ background: "#2563EB18", border: "1px solid #2563EB33" }}>
          <div>
            <p className="text-xs text-blue-400 font-semibold">{selectedCount} item{selectedCount > 1 ? "s" : ""} selected</p>
            <p className="text-base font-black text-white">₹{totalPrice.toLocaleString()}</p>
          </div>
          <Badge color="#2563EB">Total</Badge>
        </div>
      )}
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
const DEMO_CREDS = {
  accountant: { user: "admin",  pass: "admin123" },
  sales:       { user: "sales", pass: "sales123" },
  pdi:         { user: "pdi",   pass: "pdi123" },
};

function LoginView({ onLogin }) {
  const [role, setRole] = useState("accountant");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const handle = () => {
    if (role === "viewer") { onLogin("viewer"); return; }
    const c = DEMO_CREDS[role];
    if (user === c.user && pass === c.pass) onLogin(role);
    else setErr("Wrong credentials. See hint below.");
  };

  const ROLE_CONFIG = {
    accountant: { label: "Accountant / Admin", icon: "👤", color: "#7C3AED" },
    sales:       { label: "Sales Staff",        icon: "🛒", color: "#16A34A" },
    pdi:         { label: "PDI Incharge",       icon: "🔧", color: "#2563EB" },
    viewer:      { label: "Viewer (Guest)",     icon: "👁️", color: "#6B7280" },
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-5"
      style={{ background: "radial-gradient(ellipse at 50% 0%,#1a1040 0%,#08081a 60%)" }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
            style={{ background: "linear-gradient(135deg,#2563EB,#7C3AED)", boxShadow: "0 8px 32px #2563EB44" }}>🏍️</div>
          <h1 className="text-2xl font-black text-white tracking-tight">Malabar Yamaha</h1>
          <p className="text-gray-500 text-sm mt-1">Accessories Management System</p>
        </div>

        <div className="rounded-2xl p-5 space-y-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
          <div>
            <p className="text-xs text-gray-400 font-medium mb-2">SELECT ROLE</p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(ROLE_CONFIG).map(([key, cfg]) => (
                <button key={key} onClick={() => { setRole(key); setErr(""); setUser(""); setPass(""); }}
                  className="p-3 rounded-xl text-left transition-all"
                  style={role === key
                    ? { background: cfg.color + "33", border: `2px solid ${cfg.color}`, color: "#fff" }
                    : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#9CA3AF" }}>
                  <div className="text-xl mb-1">{cfg.icon}</div>
                  <div className="text-xs font-semibold leading-tight">{cfg.label}</div>
                </button>
              ))}
            </div>
          </div>

          {role !== "viewer" && (
            <>
              <Input label="Username" value={user} onChange={setUser} placeholder={DEMO_CREDS[role]?.user} />
              <Input label="Password" value={pass} onChange={setPass} placeholder="••••••••" type="password" />
              {err && <p className="text-red-400 text-xs">{err}</p>}
              <p className="text-xs text-gray-600">Demo: <span className="text-gray-400">{DEMO_CREDS[role]?.user} / {DEMO_CREDS[role]?.pass}</span></p>
            </>
          )}

          <Btn onClick={handle} color={ROLE_CONFIG[role].color} className="w-full text-center">
            {role === "viewer" ? "Enter as Viewer →" : "Login →"}
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ─── ACCOUNTANT ───────────────────────────────────────────────────────────────
function AccountantView({ customers, setCustomers, allocations, setAllocations, accessories, setAccessories, notifications, setNotifications }) {
  const [tab, setTab] = useState("dashboard");
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const [notifTab, setNotifTab] = useState("notifs");

  // New customer state
  const [nc, setNc] = useState({ name: "", mobile: "", vehicleNo: "" });
  const [ncVehicle, setNcVehicle] = useState(null);

  // New product state
  const [np, setNp] = useState({ name: "", code: "", category: "Interior", brand: "", cost: "", price: "", stock: "", minStock: "" });

  const unread = notifications.filter(n => !n.read).length;
  const pending = allocations.filter(a => a.status === "pending");
  const completed = allocations.filter(a => a.status === "completed");
  const lowStock = accessories.filter(a => a.stock <= a.minStock);
  const tallyItems = allocations.flatMap(a => a.accessories.filter(x => x.installed && !x.tallyEntered).map(x => ({ ...x, alloc: a })));

  const addCustomer = () => {
    if (!nc.name || !nc.mobile || !ncVehicle) return;
    setCustomers(p => [...p, { ...nc, id: "c" + Date.now(), vehicle: ncVehicle.display, variant: ncVehicle.variant, color: ncVehicle.color, createdAt: new Date().toISOString().split("T")[0] }]);
    setNc({ name: "", mobile: "", vehicleNo: "" }); setNcVehicle(null); setModal(null);
  };

  const addProduct = () => {
    if (!np.name) return;
    setAccessories(p => [...p, { ...np, id: "a" + Date.now(), cost: +np.cost, price: +np.price, stock: +np.stock, minStock: +np.minStock, icon: "📦" }]);
    setNp({ name: "", code: "", category: "Interior", brand: "", cost: "", price: "", stock: "", minStock: "" }); setModal(null);
  };

  const markTally = (allocId, accId) => {
    setAllocations(prev => prev.map(a => {
      if (a.id !== allocId) return a;
      const updated = a.accessories.map(x => x.id !== accId ? x : { ...x, tallyEntered: true });
      const allDone = updated.every(x => !x.installed || x.tallyEntered);
      return { ...a, accessories: updated, status: allDone ? "completed" : a.status };
    }));
  };

  const markAllTally = (allocId) => {
    setAllocations(prev => prev.map(a => a.id !== allocId ? a : {
      ...a, accessories: a.accessories.map(x => ({ ...x, tallyEntered: x.installed ? true : x.tallyEntered })), status: "completed"
    }));
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.mobile.includes(search) || (c.vehicleNo || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen" style={{ background: "#08081a", color: "#fff" }}>
      {/* Header */}
      <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-3"
        style={{ background: "rgba(8,8,26,0.96)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest">Malabar Yamaha</p>
          <h2 className="text-sm font-bold" style={{ color: "#A78BFA" }}>Accountant Dashboard</h2>
        </div>
        <div className="flex gap-2">
          <Btn small color="#2563EB" onClick={() => setModal("customer")}>+ Customer</Btn>
          <Btn small color="#7C3AED" onClick={() => setModal("product")}>+ Stock</Btn>
        </div>
      </div>

      <div className="pb-24 px-4 pt-4 space-y-4 overflow-y-auto">

        {/* DASHBOARD */}
        {tab === "dashboard" && <>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Customers",  val: customers.length,  color: "#2563EB", icon: "👥" },
              { label: "Pending",    val: pending.length,    color: "#F59E0B", icon: "⏳" },
              { label: "Completed",  val: completed.length,  color: "#22C55E", icon: "✅" },
              { label: "Low Stock",  val: lowStock.length,   color: "#EF4444", icon: "⚠️" },
            ].map(s => (
              <Card key={s.label} style={{ borderColor: s.color + "44", background: s.color + "0d" }}>
                <span className="text-2xl">{s.icon}</span>
                <p className="text-3xl font-black mt-1" style={{ color: s.color }}>{s.val}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </Card>
            ))}
          </div>

          {tallyItems.length > 0 && (
            <Card style={{ borderColor: "#F59E0B44", background: "#F59E0B08" }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-bold text-amber-400">⏰ Tally Pending ({tallyItems.length})</p>
              </div>
              <div className="space-y-2">
                {tallyItems.map((t, i) => (
                  <div key={i} className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{t.alloc.customerName} – {t.name}</p>
                      <p className="text-xs text-gray-500">{t.alloc.vehicleNo} · {t.alloc.vehicle}</p>
                    </div>
                    <Btn small color="#22C55E" onClick={() => markTally(t.alloc.id, t.id)}>✓ Done</Btn>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Recent Work Orders</p>
            <div className="space-y-2">
              {allocations.slice(0, 4).map(a => (
                <Card key={a.id}>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="min-w-0">
                      <p className="font-bold text-white text-sm">{a.customerName}</p>
                      <p className="text-xs text-gray-400">{a.vehicle} {a.variant && `· ${a.variant}`}</p>
                      {a.color && <p className="text-xs text-gray-500">🎨 {a.color} · {a.vehicleNo}</p>}
                    </div>
                    <StatusPill status={a.status} />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {a.accessories.map(acc => (
                      <span key={acc.id} className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: acc.installed ? "#22C55E18" : "#F59E0B18", color: acc.installed ? "#22C55E" : "#F59E0B" }}>
                        {acc.icon} {acc.name}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </>}

        {/* CUSTOMERS */}
        {tab === "customers" && <>
          <Input value={search} onChange={setSearch} placeholder="🔍 Name, mobile, vehicle no..." />
          <div className="space-y-2">
            {filteredCustomers.map(c => {
              const alloc = allocations.find(a => a.customerId === c.id);
              return (
                <Card key={c.id}>
                  <div className="flex justify-between items-start gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-white">{c.name}</p>
                      <p className="text-xs text-gray-400">📱 {c.mobile}</p>
                      <p className="text-xs text-gray-400">🏍️ {c.vehicle}{c.variant ? ` · ${c.variant}` : ""}</p>
                      {c.color && <p className="text-xs text-gray-500">🎨 {c.color}</p>}
                      {c.vehicleNo && <p className="text-xs text-gray-500">🔖 {c.vehicleNo}</p>}
                    </div>
                    <div className="flex-shrink-0">{alloc ? <StatusPill status={alloc.status} /> : <Badge color="#6B7280">No Alloc</Badge>}</div>
                  </div>
                  {alloc && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {alloc.accessories.map(acc => (
                        <span key={acc.id} className="text-xs px-2 py-0.5 rounded-full"
                          style={{ background: acc.installed ? "#22C55E18" : "#F59E0B18", color: acc.installed ? "#22C55E" : "#F59E0B" }}>
                          {acc.icon} {acc.name}
                        </span>
                      ))}
                    </div>
                  )}
                </Card>
              );
            })}
            {filteredCustomers.length === 0 && <p className="text-center text-gray-500 text-sm py-10">No customers found</p>}
          </div>
        </>}

        {/* STOCK */}
        {tab === "stock" && <>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest">{accessories.length} Products · {lowStock.length} Low Stock</p>
          <div className="space-y-2">
            {accessories.map(a => (
              <Card key={a.id} style={{ borderColor: a.stock <= a.minStock ? "#EF444444" : "rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl w-9 text-center">{a.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-white truncate">{a.name}</p>
                    <p className="text-xs text-gray-500">{a.code} · {a.category} · ₹{a.price}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-2xl font-black ${a.stock <= a.minStock ? "text-red-400" : "text-green-400"}`}>{a.stock}</p>
                    <p className="text-[10px] text-gray-600">min {a.minStock}</p>
                    {a.stock <= a.minStock && <p className="text-[10px] text-red-400 font-bold">LOW ⚠️</p>}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>}

        {/* NOTIFICATIONS */}
        {tab === "notifications" && <>
          <div className="flex gap-2">
            {[["notifs", "🔔 Alerts"], ["history", "📜 Tally History"]].map(([id, label]) => (
              <button key={id} onClick={() => setNotifTab(id)} className="flex-1 py-2 text-xs font-bold rounded-xl transition-all"
                style={notifTab === id ? { background: "#7C3AED", color: "#fff" } : { background: "rgba(255,255,255,0.05)", color: "#6B7280" }}>
                {label}
              </button>
            ))}
          </div>

          {notifTab === "notifs" && (
            <div className="space-y-2">
              {unread > 0 && <Btn small color="#7C3AED" onClick={() => setNotifications(p => p.map(n => ({ ...n, read: true })))}>Mark all read</Btn>}
              {notifications.map(n => (
                <Card key={n.id} style={{ borderColor: n.read ? "rgba(255,255,255,0.05)" : "#7C3AED44", background: n.read ? "rgba(255,255,255,0.02)" : "#7C3AED0d" }}>
                  <div className="flex gap-2">
                    <span className="text-lg">{n.type === "install" ? "🔧" : n.type === "stock" ? "⚠️" : "📋"}</span>
                    <div className="flex-1">
                      <p className={`text-sm ${n.read ? "text-gray-400" : "text-white font-semibold"}`}>{n.message}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{n.time}</p>
                    </div>
                    {!n.read && <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#A78BFA" }} />}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {notifTab === "history" && (
            <div className="space-y-2">
              {allocations.map(a => (
                <Card key={a.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-sm text-white">{a.customerName}</p>
                      <p className="text-xs text-gray-400">{a.vehicle} · {a.vehicleNo}</p>
                    </div>
                    <Btn small color="#22C55E" onClick={() => markAllTally(a.id)}>Mark All ✓</Btn>
                  </div>
                  <div className="space-y-1">
                    {a.accessories.filter(x => x.installed).map(acc => (
                      <div key={acc.id} className="flex items-center justify-between">
                        <span className="text-xs text-gray-300">{acc.icon} {acc.name}</span>
                        <div className="flex items-center gap-2">
                          <Badge color={acc.tallyEntered ? "#22C55E" : "#F59E0B"}>{acc.tallyEntered ? "Entered" : "Pending"}</Badge>
                          {!acc.tallyEntered && <Btn small color="#22C55E" onClick={() => markTally(a.id, acc.id)}>✓</Btn>}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </>}

        {/* REPORTS */}
        {tab === "reports" && <>
          {[
            { title: "Customer Report",      desc: `${customers.length} total customers`,                icon: "👥", color: "#2563EB" },
            { title: "Installation Report",  desc: `${completed.length} done · ${pending.length} pending`, icon: "🔧", color: "#22C55E" },
            { title: "Stock Report",         desc: `${accessories.length} products · ${lowStock.length} low`, icon: "📦", color: "#F59E0B" },
            { title: "Tally Pending Report", desc: `${tallyItems.length} entries pending`,              icon: "📋", color: "#7C3AED" },
            { title: "Vehicle Customization",desc: "Color, variant & accessory combos",                icon: "🎨", color: "#EF4444" },
          ].map(r => (
            <Card key={r.title} style={{ borderColor: r.color + "33" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: r.color + "22" }}>{r.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-white">{r.title}</p>
                  <p className="text-xs text-gray-500">{r.desc}</p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Btn small outline color={r.color}>PDF</Btn>
                  <Btn small color={r.color}>Excel</Btn>
                </div>
              </div>
            </Card>
          ))}
        </>}
      </div>

      <BottomNav active={tab} setActive={setTab} color="#7C3AED" tabs={[
        { id: "dashboard", icon: "⊞", label: "Home" },
        { id: "customers", icon: "👥", label: "Customers" },
        { id: "stock",     icon: "📦", label: "Stock" },
        { id: "notifications", icon: "🔔", label: unread > 0 ? `(${unread})` : "Alerts", badge: unread },
        { id: "reports",   icon: "📊", label: "Reports" },
      ]} />

      {/* Add Customer Modal */}
      <Modal open={modal === "customer"} onClose={() => setModal(null)} title="➕ Add New Customer">
        <div className="space-y-3">
          <Input label="Customer Name" value={nc.name} onChange={v => setNc(p => ({ ...p, name: v }))} placeholder="Full name" required />
          <Input label="Mobile Number" value={nc.mobile} onChange={v => setNc(p => ({ ...p, mobile: v }))} placeholder="9847XXXXXX" />
          <Input label="Vehicle Number" value={nc.vehicleNo} onChange={v => setNc(p => ({ ...p, vehicleNo: v }))} placeholder="KL 10 AB 1234" />
          <div>
            <p className="text-xs text-gray-400 font-medium mb-2">VEHICLE DETAILS</p>
            <VehiclePicker value={ncVehicle} onChange={setNcVehicle} />
          </div>
          <Btn onClick={addCustomer} color="#2563EB" className="w-full" disabled={!nc.name || !nc.mobile || !ncVehicle}>
            Save Customer
          </Btn>
        </div>
      </Modal>

      {/* Add Product Modal */}
      <Modal open={modal === "product"} onClose={() => setModal(null)} title="📦 Add New Product">
        <div className="space-y-3">
          <Input label="Product Name" value={np.name} onChange={v => setNp(p => ({ ...p, name: v }))} placeholder="e.g. Seat Cover" required />
          <Input label="Product Code" value={np.code} onChange={v => setNp(p => ({ ...p, code: v }))} placeholder="SC001" />
          <Sel label="Category" value={np.category} onChange={v => setNp(p => ({ ...p, category: v }))}
            options={["Interior","Exterior","Comfort","Accessory","Storage","Customization"]} />
          <Input label="Brand" value={np.brand} onChange={v => setNp(p => ({ ...p, brand: v }))} placeholder="Brand name" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Cost ₹" value={np.cost} onChange={v => setNp(p => ({ ...p, cost: v }))} type="number" placeholder="0" />
            <Input label="Price ₹" value={np.price} onChange={v => setNp(p => ({ ...p, price: v }))} type="number" placeholder="0" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Stock Qty" value={np.stock} onChange={v => setNp(p => ({ ...p, stock: v }))} type="number" placeholder="0" />
            <Input label="Min Stock" value={np.minStock} onChange={v => setNp(p => ({ ...p, minStock: v }))} type="number" placeholder="5" />
          </div>
          <Btn onClick={addProduct} color="#7C3AED" className="w-full" disabled={!np.name}>Add Product</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ─── SALES VIEW ───────────────────────────────────────────────────────────────
function SalesView({ customers, allocations, setAllocations, accessories, setNotifications }) {
  const [tab, setTab] = useState("allocate");
  const [selCustomer, setSelCustomer] = useState("");
  const [selAcc, setSelAcc] = useState({});
  const [search, setSearch] = useState("");
  const [done, setDone] = useState(false);

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.mobile.includes(search));
  const chosenCount = Object.values(selAcc).filter(Boolean).length;

  const submit = () => {
    const cust = customers.find(c => c.id === selCustomer);
    const chosen = accessories.filter(a => selAcc[a.id]);
    const newAlloc = {
      id: "al" + Date.now(), customerId: cust.id, customerName: cust.name,
      vehicle: cust.vehicle, variant: cust.variant, color: cust.color, vehicleNo: cust.vehicleNo,
      accessories: chosen.map(a => ({ id: a.id, name: a.name, icon: a.icon, category: a.category, price: a.price, installed: false, tallyEntered: false })),
      status: "pending", allocatedBy: "Sales", allocatedAt: new Date().toLocaleString(),
    };
    setAllocations(p => [...p.filter(a => a.customerId !== cust.id), newAlloc]);
    setNotifications(p => [{ id: "n" + Date.now(), message: `${chosen.length} accessories allocated for ${cust.name} by Sales`, time: new Date().toLocaleTimeString(), read: false, type: "install" }, ...p]);
    setDone(true);
    setTimeout(() => { setDone(false); setSelAcc({}); setSelCustomer(""); setSearch(""); }, 2500);
  };

  return (
    <div className="min-h-screen" style={{ background: "#08081a", color: "#fff" }}>
      <div className="sticky top-0 z-30 px-4 py-3" style={{ background: "rgba(8,8,26,0.96)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <p className="text-[10px] text-gray-600 uppercase tracking-widest">Malabar Yamaha</p>
        <h2 className="text-sm font-bold" style={{ color: "#4ADE80" }}>Sales Staff</h2>
      </div>

      <div className="pb-24 px-4 pt-4 space-y-4">
        {tab === "allocate" && <>
          {done ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">✅</div>
              <p className="text-xl font-black text-green-400">Sent to PDI!</p>
              <p className="text-gray-500 text-sm mt-2">PDI team notified</p>
            </div>
          ) : <>
            <div>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-2">1. Select Customer</p>
              <Input value={search} onChange={setSearch} placeholder="🔍 Search by name or mobile..." />
              <div className="mt-2 space-y-1.5 max-h-44 overflow-y-auto">
                {filtered.map(c => (
                  <button key={c.id} onClick={() => { setSelCustomer(c.id); setSearch(""); }}
                    className="w-full text-left p-3 rounded-xl transition-all"
                    style={selCustomer === c.id
                      ? { background: "#16A34A33", border: "1.5px solid #16A34A" }
                      : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <p className="text-sm font-semibold text-white">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.vehicle}{c.variant ? ` · ${c.variant}` : ""}{c.color ? ` · 🎨 ${c.color}` : ""}</p>
                    <p className="text-xs text-gray-500">{c.vehicleNo}</p>
                  </button>
                ))}
              </div>
            </div>

            {selCustomer && <>
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-2">2. Select Accessories</p>
                <AccessoryPicker accessories={accessories} selected={selAcc} onToggle={id => setSelAcc(p => ({ ...p, [id]: !p[id] }))} />
              </div>
              <Btn onClick={submit} color="#16A34A" className="w-full" disabled={chosenCount === 0}>
                Submit to PDI Team → ({chosenCount} items)
              </Btn>
            </>}
          </>}
        </>}

        {tab === "status" && (
          <div className="space-y-3">
            {allocations.filter(a => a.allocatedBy === "Sales").length === 0 && (
              <p className="text-center text-gray-500 text-sm py-12">No allocations yet</p>
            )}
            {allocations.filter(a => a.allocatedBy === "Sales").map(a => (
              <Card key={a.id}>
                <div className="flex justify-between items-start mb-2 gap-2">
                  <div className="min-w-0">
                    <p className="font-bold text-white">{a.customerName}</p>
                    <p className="text-xs text-gray-400">{a.vehicle}{a.variant ? ` · ${a.variant}` : ""}</p>
                    {a.color && <p className="text-xs text-gray-500">🎨 {a.color}</p>}
                  </div>
                  <StatusPill status={a.status} />
                </div>
                <div className="space-y-1 mt-2">
                  {a.accessories.map(acc => (
                    <div key={acc.id} className="flex items-center gap-2 text-xs">
                      <span>{acc.icon}</span>
                      <span className={acc.installed ? "text-green-400" : "text-gray-400"}>{acc.name}</span>
                      <span className="ml-auto">{acc.installed ? "✅" : "⏳"}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <BottomNav active={tab} setActive={setTab} color="#16A34A" tabs={[
        { id: "allocate", icon: "✅", label: "Allocate" },
        { id: "status",   icon: "📋", label: "My Work" },
      ]} />
    </div>
  );
}

// ─── PDI VIEW ─────────────────────────────────────────────────────────────────
function PDIView({ customers, allocations, setAllocations, accessories, setNotifications }) {
  const [tab, setTab] = useState("pending");
  const [modal, setModal] = useState(null); // "direct"
  const [search, setSearch] = useState("");
  const [selCust, setSelCust] = useState("");
  const [selAcc, setSelAcc] = useState({});
  const [custSearch, setCustSearch] = useState("");
  const [done, setDone] = useState(false);

  const pending = allocations.filter(a => a.status === "pending");
  const completed = allocations.filter(a => a.status === "completed");

  const markInstalled = (allocId, accId) => {
    setAllocations(prev => prev.map(a => {
      if (a.id !== allocId) return a;
      const updated = a.accessories.map(x => x.id !== accId ? x : { ...x, installed: true });
      const allDone = updated.every(x => x.installed);
      const accName = updated.find(x => x.id === accId)?.name;
      setNotifications(n => [{
        id: "nn" + Date.now(),
        message: `${accName} installed for ${a.customerName} (${a.vehicle})`,
        time: new Date().toLocaleTimeString(), read: false, type: "install"
      }, ...n]);
      if (allDone) setNotifications(n => [{
        id: "nnt" + Date.now(),
        message: `All accessories done for ${a.customerName} – Tally Pending`,
        time: new Date().toLocaleTimeString(), read: false, type: "tally"
      }, ...n]);
      return { ...a, accessories: updated, status: allDone ? "completed" : "pending" };
    }));
  };

  const markAllInstalled = (allocId) => {
    setAllocations(prev => prev.map(a => {
      if (a.id !== allocId) return a;
      const updated = a.accessories.map(x => ({ ...x, installed: true }));
      setNotifications(n => [{ id: "nn" + Date.now(), message: `All accessories installed for ${a.customerName} – Tally Pending`, time: new Date().toLocaleTimeString(), read: false, type: "tally" }, ...n]);
      return { ...a, accessories: updated, status: "completed" };
    }));
  };

  // Direct entry: PDI creates allocation + marks installed in one go
  const submitDirect = () => {
    if (!selCust) return;
    const cust = customers.find(c => c.id === selCust);
    const chosen = accessories.filter(a => selAcc[a.id]);
    if (!chosen.length) return;
    const newAlloc = {
      id: "al" + Date.now(), customerId: cust.id, customerName: cust.name,
      vehicle: cust.vehicle, variant: cust.variant, color: cust.color, vehicleNo: cust.vehicleNo,
      accessories: chosen.map(a => ({ id: a.id, name: a.name, icon: a.icon, category: a.category, price: a.price, installed: true, tallyEntered: false })),
      status: "completed", allocatedBy: "PDI", allocatedAt: new Date().toLocaleString(),
    };
    setAllocations(p => [...p.filter(a => a.customerId !== cust.id), newAlloc]);
    setNotifications(n => [{ id: "nn" + Date.now(), message: `PDI Direct: ${chosen.length} items installed for ${cust.name} – Tally Pending`, time: new Date().toLocaleTimeString(), read: false, type: "tally" }, ...n]);
    setDone(true);
    setTimeout(() => { setDone(false); setModal(null); setSelCust(""); setSelAcc({}); setCustSearch(""); }, 2000);
  };

  const filtSearch = allocations.filter(a => {
    const matchStatus = a.status === tab;
    const q = search.toLowerCase();
    return matchStatus && (a.customerName.toLowerCase().includes(q) || (a.vehicleNo || "").toLowerCase().includes(q) || !q);
  });

  const filtCusts = customers.filter(c =>
    c.name.toLowerCase().includes(custSearch.toLowerCase()) || c.mobile.includes(custSearch)
  );

  return (
    <div className="min-h-screen" style={{ background: "#08081a", color: "#fff" }}>
      <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-3"
        style={{ background: "rgba(8,8,26,0.96)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest">Malabar Yamaha</p>
          <h2 className="text-sm font-bold" style={{ color: "#60A5FA" }}>PDI Incharge</h2>
        </div>
        <Btn small color="#2563EB" onClick={() => { setModal("direct"); setDone(false); }}>
          🔧 Direct Entry
        </Btn>
      </div>

      <div className="pb-24 px-4 pt-4 space-y-4">
        <div className="flex gap-2">
          {[["pending", `⏳ Pending (${pending.length})`], ["completed", `✅ Completed (${completed.length})`]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className="flex-1 py-2 text-xs font-bold rounded-xl transition-all"
              style={tab === id ? { background: "#2563EB", color: "#fff" } : { background: "rgba(255,255,255,0.05)", color: "#6B7280" }}>
              {label}
            </button>
          ))}
        </div>

        <Input value={search} onChange={setSearch} placeholder="🔍 Search customer or vehicle..." />

        <div className="space-y-3">
          {filtSearch.length === 0 && (
            <div className="text-center py-14">
              <p className="text-4xl mb-3">{tab === "pending" ? "🎉" : "📋"}</p>
              <p className="text-gray-500 text-sm">{tab === "pending" ? "All done! No pending work." : "No completed records yet."}</p>
            </div>
          )}
          {filtSearch.map(alloc => (
            <Card key={alloc.id}>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="min-w-0">
                  <p className="font-bold text-white">{alloc.customerName}</p>
                  <p className="text-xs text-gray-400">{alloc.vehicle}{alloc.variant ? ` · ${alloc.variant}` : ""}</p>
                  {alloc.color && <p className="text-xs text-gray-500">🎨 {alloc.color} · {alloc.vehicleNo}</p>}
                  <p className="text-xs text-gray-600 mt-0.5">By {alloc.allocatedBy} · {alloc.allocatedAt}</p>
                </div>
                <div className="flex flex-col gap-1 items-end flex-shrink-0">
                  <StatusPill status={alloc.status} />
                  {alloc.status === "pending" && (
                    <Btn small color="#22C55E" onClick={() => markAllInstalled(alloc.id)}>All Done ✓</Btn>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                {alloc.accessories.map(acc => (
                  <div key={acc.id} className="flex items-center gap-3 p-2.5 rounded-xl"
                    style={{ background: acc.installed ? "#22C55E0d" : "rgba(255,255,255,0.03)", border: `1px solid ${acc.installed ? "#22C55E33" : "rgba(255,255,255,0.06)"}` }}>
                    <span className="text-xl w-7 text-center">{acc.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${acc.installed ? "text-green-400" : "text-white"}`}>{acc.name}</p>
                      <p className="text-xs text-gray-600">{acc.category} · ₹{acc.price}</p>
                    </div>
                    {acc.installed
                      ? <Badge color="#22C55E">✅ Done</Badge>
                      : <Btn small color="#2563EB" onClick={() => markInstalled(alloc.id, acc.id)}>Mark Done</Btn>
                    }
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <BottomNav active={tab} setActive={setTab} color="#2563EB" tabs={[
        { id: "pending",   icon: "⏳", label: `Pending (${pending.length})` },
        { id: "completed", icon: "✅", label: "Completed" },
      ]} />

      {/* Direct Entry Modal */}
      <Modal open={modal === "direct"} onClose={() => { setModal(null); setSelCust(""); setSelAcc({}); setCustSearch(""); setDone(false); }} title="🔧 PDI Direct Installation">
        {done ? (
          <div className="text-center py-10">
            <div className="text-5xl mb-3">✅</div>
            <p className="text-lg font-black text-green-400">Installation Recorded!</p>
            <p className="text-gray-500 text-sm mt-1">Accountant notified for Tally</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl p-3 text-xs text-blue-300" style={{ background: "#2563EB18", border: "1px solid #2563EB33" }}>
              ℹ️ Use this when Sales Staff has not allocated accessories. PDI can select customer, choose accessories, and mark all as installed directly.
            </div>

            <div>
              <p className="text-xs text-gray-400 font-semibold mb-2">1. SELECT CUSTOMER</p>
              <Input value={custSearch} onChange={setCustSearch} placeholder="Search by name or mobile..." />
              <div className="mt-2 space-y-1 max-h-40 overflow-y-auto">
                {filtCusts.map(c => (
                  <button key={c.id} onClick={() => setSelCust(c.id)}
                    className="w-full text-left p-2.5 rounded-xl transition-all"
                    style={selCust === c.id
                      ? { background: "#2563EB33", border: "1.5px solid #2563EB", color: "#fff" }
                      : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "#ccc" }}>
                    <p className="text-sm font-semibold">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.vehicle}{c.variant ? ` · ${c.variant}` : ""}{c.color ? ` · 🎨 ${c.color}` : ""} · {c.vehicleNo}</p>
                  </button>
                ))}
              </div>
            </div>

            {selCust && (
              <div>
                <p className="text-xs text-gray-400 font-semibold mb-2">2. SELECT ACCESSORIES INSTALLED</p>
                <AccessoryPicker accessories={accessories} selected={selAcc} onToggle={id => setSelAcc(p => ({ ...p, [id]: !p[id] }))} />
              </div>
            )}

            {selCust && Object.values(selAcc).some(Boolean) && (
              <Btn onClick={submitDirect} color="#22C55E" className="w-full">
                ✅ Mark All as Installed & Notify Accountant
              </Btn>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

// ─── VIEWER VIEW ──────────────────────────────────────────────────────────────
function ViewerView({ allocations }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = allocations.filter(a =>
    (filter === "all" || a.status === filter) &&
    (a.customerName.toLowerCase().includes(search.toLowerCase()) || (a.vehicleNo || "").toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen" style={{ background: "#08081a", color: "#fff" }}>
      <div className="sticky top-0 z-30 px-4 py-3" style={{ background: "rgba(8,8,26,0.96)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <p className="text-[10px] text-gray-600 uppercase tracking-widest">Malabar Yamaha · View Only</p>
        <h2 className="text-sm font-bold text-gray-300">Installation Status</h2>
      </div>

      <div className="px-4 pt-4 pb-8 space-y-4">
        <Input value={search} onChange={setSearch} placeholder="🔍 Search customer or vehicle no..." />
        <div className="flex gap-2">
          {[["all", "All"], ["pending", "⏳ Pending"], ["completed", "✅ Done"]].map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val)} className="px-3 py-1.5 rounded-xl text-xs font-semibold flex-shrink-0 transition-all"
              style={filter === val ? { background: "#6B7280", color: "#fff" } : { background: "rgba(255,255,255,0.05)", color: "#6B7280", border: "1px solid rgba(255,255,255,0.08)" }}>
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map(a => (
            <Card key={a.id}>
              <div className="flex justify-between items-start gap-2 mb-2">
                <div className="min-w-0">
                  <p className="font-bold text-white">{a.customerName}</p>
                  <p className="text-xs text-gray-400">{a.vehicle}{a.variant ? ` · ${a.variant}` : ""}</p>
                  {a.color && <p className="text-xs text-gray-500">🎨 {a.color} · {a.vehicleNo}</p>}
                </div>
                <StatusPill status={a.status} />
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                {a.accessories.map(acc => (
                  <span key={acc.id} className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: acc.installed ? "#22C55E18" : "#F59E0B18", color: acc.installed ? "#22C55E" : "#F59E0B" }}>
                    {acc.icon} {acc.name} {acc.installed ? "✓" : "⏳"}
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-600 mt-2">By {a.allocatedBy} · {a.allocatedAt}</p>
            </Card>
          ))}
          {filtered.length === 0 && <p className="text-center text-gray-500 text-sm py-14">No records found</p>}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [role, setRole] = useState(null);
  const [customers, setCustomers] = useState(INIT_CUSTOMERS);
  const [allocations, setAllocations] = useState(INIT_ALLOCATIONS);
  const [accessories, setAccessories] = useState(ACCESSORIES_MASTER);
  const [notifications, setNotifications] = useState(INIT_NOTIFICATIONS);

  const shared = { customers, setCustomers, allocations, setAllocations, accessories, setAccessories, notifications, setNotifications };

  if (!role) return <LoginView onLogin={setRole} />;

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <button onClick={() => setRole(null)}
        className="fixed top-2 left-2 z-50 text-xs text-gray-600 hover:text-gray-300 px-2 py-1 rounded-lg transition-colors"
        style={{ background: "rgba(0,0,0,0.6)" }}>
        ⬅ Roles
      </button>
      {role === "accountant" && <AccountantView {...shared} />}
      {role === "sales"      && <SalesView {...shared} />}
      {role === "pdi"        && <PDIView {...shared} />}
      {role === "viewer"     && <ViewerView allocations={allocations} customers={customers} />}
    </div>
  );
}
