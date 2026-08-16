import React, { useEffect, useMemo, useState } from "react";
import { NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

const initialProducts = [
  { id: 1, name: "کیف چرمی کلاسیک", category: "کیف", price: 1850000, stock: 24, sold: 124, status: "فعال" },
  { id: 2, name: "کت سورمه‌ای", category: "پوشاک", price: 4200000, stock: 12, sold: 98, status: "فعال" },
  { id: 3, name: "ساعت مینیمال", category: "اکسسوری", price: 2750000, stock: 8, sold: 84, status: "فعال" },
  { id: 4, name: "کیف دستی زنانه", category: "کیف", price: 3100000, stock: 4, sold: 72, status: "کمبود موجودی" },
  { id: 5, name: "شال نخی", category: "پوشاک", price: 650000, stock: 46, sold: 61, status: "فعال" }
];

const initialOrders = [
  { id: "ORD-2048", customer: "مریم احمدی", date: "۱۴۰۵/۰۵/۲۴", amount: 1850000, status: "تکمیل شده" },
  { id: "ORD-2047", customer: "سارا محمدی", date: "۱۴۰۵/۰۵/۲۴", amount: 980000, status: "در انتظار" },
  { id: "ORD-2046", customer: "نگار کریمی", date: "۱۴۰۵/۰۵/۲۳", amount: 2450000, status: "تکمیل شده" },
  { id: "ORD-2045", customer: "الهام رضایی", date: "۱۴۰۵/۰۵/۲۳", amount: 750000, status: "لغو شده" },
  { id: "ORD-2044", customer: "نازنین مرادی", date: "۱۴۰۵/۰۵/۲۲", amount: 3150000, status: "تکمیل شده" }
];

const initialCustomers = [
  { id: 1, name: "مریم احمدی", phone: "۰۹۱۲۱۲۳۴۵۶۷", orders: 14, spent: 12800000, last: "امروز" },
  { id: 2, name: "سارا محمدی", phone: "۰۹۱۷۴۵۶۷۸۹۰", orders: 9, spent: 7400000, last: "امروز" },
  { id: 3, name: "نگار کریمی", phone: "۰۹۳۵۲۳۴۵۶۷۸", orders: 18, spent: 19600000, last: "دیروز" },
  { id: 4, name: "الهام رضایی", phone: "۰۹۱۹۳۴۵۶۷۸۹", orders: 6, spent: 3900000, last: "۳ روز پیش" }
];

const initialExpenses = [
  { id: 1, title: "خرید موجودی", category: "کالا", amount: 24000000, date: "۱۴۰۵/۰۵/۲۰" },
  { id: 2, title: "تبلیغات اینستاگرام", category: "بازاریابی", amount: 6500000, date: "۱۴۰۵/۰۵/۱۸" },
  { id: 3, title: "هزینه ارسال", category: "عملیاتی", amount: 3800000, date: "۱۴۰۵/۰۵/۱۵" },
  { id: 4, title: "هاست و دامنه", category: "فناوری", amount: 1200000, date: "۱۴۰۵/۰۵/۰۸" }
];

const money = (n) => new Intl.NumberFormat("fa-IR").format(n) + " تومان";
const number = (n) => new Intl.NumberFormat("fa-IR").format(n);

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("gmora-theme") === "dark");
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [customers] = useState(initialCustomers);
  const [expenses, setExpenses] = useState(initialExpenses);
  const [notifications, setNotifications] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("shop-theme", dark ? "dark" : "light");
  }, [dark]);

  const addToast = (message, type = "success") => {
    const id = Date.now();
    setNotifications((n) => [...n, { id, message, type }]);
    setTimeout(() => setNotifications((n) => n.filter((x) => x.id !== id)), 3000);
  };

  return (
    <div className="app-shell">
      <Sidebar mobileOpen={mobileOpen} closeMobile={() => setMobileOpen(false)} />
      <main className="main-content">
        <Topbar dark={dark} setDark={setDark} openMobile={() => setMobileOpen(true)} notifications={notifications} />
        <div className="page-container">
          <Routes>
            <Route path="/" element={<Dashboard products={products} orders={orders} expenses={expenses} />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/orders" element={<Orders orders={orders} setOrders={setOrders} toast={addToast} />} />
            <Route path="/products" element={<Products products={products} setProducts={setProducts} toast={addToast} />} />
            <Route path="/customers" element={<Customers customers={customers} />} />
            <Route path="/expenses" element={<Expenses expenses={expenses} setExpenses={setExpenses} toast={addToast} />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings dark={dark} setDark={setDark} toast={addToast} />} />
          </Routes>
        </div>
      </main>
      <ToastStack notifications={notifications} />
    </div>
  );
}

function Sidebar({ mobileOpen, closeMobile }) {
  const items = [
    ["/", "bi-grid-1x2-fill", "داشبورد"],
    ["/sales", "bi-graph-up-arrow", "فروش و درآمد"],
    ["/orders", "bi-bag-check", "سفارش‌ها"],
    ["/products", "bi-box-seam", "محصولات"],
    ["/customers", "bi-people", "مشتری‌ها"],
    ["/expenses", "bi-wallet2", "هزینه‌ها"],
    ["/reports", "bi-bar-chart-line", "گزارش‌ها"]
  ];
  return (
    <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-mark">G</div>
        <div><strong>codenova</strong><small>SHOP ANALYTICS</small></div>
        <button className="mobile-close" onClick={closeMobile}><i className="bi bi-x-lg"/></button>
      </div>
      <div className="nav-section-title">منوی اصلی</div>
      <nav>
        {items.map(([to, icon, label]) => (
          <NavLink key={to} end={to === "/"} to={to} onClick={closeMobile} className={({isActive}) => `side-link ${isActive ? "active" : ""}`}>
            <i className={`bi ${icon}`}></i><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="nav-section-title mt-4">حساب کاربری</div>
      <NavLink to="/settings" onClick={closeMobile} className={({isActive}) => `side-link ${isActive ? "active" : ""}`}>
        <i className="bi bi-gear"></i><span>تنظیمات</span>
      </NavLink>
      <div className="sidebar-growth">
        <div className="spark">✦</div>
        <strong>رشد فروشگاه</strong>
        <p>گزارش‌ها و فرصت‌های رشد را بررسی کن.</p>
        <NavLink to="/reports" onClick={closeMobile}>مشاهده گزارش‌ها</NavLink>
      </div>
      <div className="side-user">
        <div className="avatar">غ</div>
        <div><strong>اسم مدیر</strong><small>مدیر فروشگاه</small></div>
      </div>
    </aside>
  );
}

function Topbar({ dark, setDark, openMobile }) {
  const location = useLocation();
  const titles = {
    "/": ["سلام غزل 👋", "اینجا وضعیت فروشگاهت را بررسی کن."],
    "/sales": ["فروش و درآمد", "عملکرد مالی فروشگاه را بررسی کن."],
    "/orders": ["سفارش‌ها", "تمام سفارش‌های فروشگاه را مدیریت کن."],
    "/products": ["محصولات", "محصولات و موجودی را مدیریت کن."],
    "/customers": ["مشتری‌ها", "رفتار و ارزش مشتری‌ها را بررسی کن."],
    "/expenses": ["هزینه‌ها", "هزینه‌های فروشگاه را ثبت و مدیریت کن."],
    "/reports": ["گزارش‌ها", "گزارش‌های تحلیلی فروشگاه."],
    "/settings": ["تنظیمات", "تنظیمات پنل و حساب کاربری."]
  };
  const [title, subtitle] = titles[location.pathname] || titles["/"];
  return (
    <header className="topbar">
      <div className="topbar-title">
        <button className="mobile-menu" onClick={openMobile}><i className="bi bi-list"/></button>
        <div><h1>{title}</h1><p>{subtitle}</p></div>
      </div>
      <div className="top-actions">
        <button className="top-icon" onClick={() => alert("اعلان جدیدی ندارید.")}><i className="bi bi-bell"/></button>
        <button className="top-icon" onClick={() => setDark(!dark)} title="تغییر حالت">
          <i className={`bi ${dark ? "bi-sun" : "bi-moon-stars"}`}></i>
        </button>
        <div className="profile-chip"><div className="avatar small">غ</div><span>غزل</span><i className="bi bi-chevron-down"/></div>
      </div>
    </header>
  );
}

function PageTitle({ title, subtitle, action }) {
  return <div className="page-title"><div><h2>{title}</h2><p>{subtitle}</p></div>{action}</div>;
}

function StatCard({ icon, label, value, growth, tone = "navy" }) {
  return <div className="stat-card">
    <div className="stat-head"><div className={`stat-icon ${tone}`}><i className={`bi ${icon}`}/></div><span className="growth up">+{growth}%</span></div>
    <span className="stat-label">{label}</span><strong>{value}</strong><small>نسبت به دوره قبل</small>
  </div>;
}

function Dashboard({ products, orders, expenses }) {
  const salesData = {
    labels: ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر"],
    datasets: [{ label: "فروش", data: [52, 67, 61, 78, 91, 83, 128], borderColor: "#111827", backgroundColor: "rgba(17,24,39,.08)", fill: true, tension: .4, pointRadius: 3 }]
  };
  const doughnut = { labels: ["سود خالص","هزینه"], datasets: [{ data: [38.65, 89.8], backgroundColor: ["#13a673","#e7b24e"], borderWidth: 0 }] };
  return <>
    <PageTitle title="داشبورد" subtitle="خلاصه‌ای از عملکرد فروشگاه در این ماه." action={<button className="btn-main"><i className="bi bi-download"/> خروجی گزارش</button>} />
    <div className="stats-grid">
      <StatCard icon="bi-cash-stack" label="فروش کل" value={money(128450000)} growth="18.4" tone="blue"/>
      <StatCard icon="bi-graph-up-arrow" label="سود خالص" value={money(38650000)} growth="12.8" tone="green"/>
      <StatCard icon="bi-bag-check" label="تعداد سفارش‌ها" value={number(428)} growth="8.2" tone="orange"/>
      <StatCard icon="bi-receipt" label="میانگین ارزش سفارش" value={money(300100)} growth="5.6" tone="purple"/>
    </div>
    <div className="two-col">
      <Panel title="روند فروش" subtitle="فروش هفت ماه اخیر"><div className="chart-box"><Line data={salesData} options={chartOptions(false)}/></div></Panel>
      <Panel title="سود و هزینه" subtitle="مقایسه عملکرد مالی"><div className="donut-box"><Doughnut data={doughnut} options={doughnutOptions}/></div><div className="chart-legend"><span><b className="dot green"/> سود</span><span><b className="dot gold"/> هزینه</span></div></Panel>
    </div>
    <div className="two-col">
      <Panel title="محصولات پرفروش" subtitle="بر اساس تعداد فروش" action={<NavLink to="/products" className="panel-link">مشاهده همه</NavLink>}>
        <ProductMiniList products={products.slice(0,4)}/>
      </Panel>
      <Panel title="آخرین سفارش‌ها" subtitle="آخرین فعالیت‌های فروشگاه" action={<NavLink to="/orders" className="panel-link">مشاهده همه</NavLink>}>
        <OrderMiniList orders={orders.slice(0,4)}/>
      </Panel>
    </div>
    <div className="insight-card">
      <div><span className="ai-pill">✦ تحلیل هوشمند</span><h3>یک فرصت برای رشد فروشگاهت پیدا کردیم.</h3><p>محصول «کیف چرمی کلاسیک» رشد خوبی داشته. افزایش موجودی و تبلیغات هدفمند می‌تواند فروش ماه بعد را افزایش دهد.</p><button className="btn-light">مشاهده تحلیل</button></div>
      <div className="insight-orb"><i className="bi bi-arrow-up-right"/></div>
    </div>
  </>;
}

function Panel({ title, subtitle, action, children }) {
  return <section className="panel"><div className="panel-head"><div><h3>{title}</h3><p>{subtitle}</p></div>{action}</div>{children}</section>;
}

function ProductMiniList({ products }) {
  return <div>{products.map(p => <div className="mini-row" key={p.id}><div className="product-thumb">{p.name.slice(0,1)}</div><div className="mini-main"><strong>{p.name}</strong><small>{number(p.sold)} فروش</small></div><strong>{(p.price/1000000).toFixed(1)}M</strong></div>)}</div>;
}

function OrderMiniList({ orders }) {
  return <div>{orders.map(o => <div className="mini-row" key={o.id}><div className="customer-avatar">{o.customer.slice(0,1)}</div><div className="mini-main"><strong>{o.customer}</strong><small>{o.id}</small></div><Status status={o.status}/><strong>{number(o.amount)}</strong></div>)}</div>;
}

function Status({ status }) {
  const cls = status === "تکمیل شده" || status === "فعال" ? "success" : status === "در انتظار" || status === "کمبود موجودی" ? "warning" : "danger";
  return <span className={`status ${cls}`}>{status}</span>;
}

function chartOptions(currency = true) {
  return { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{y:{grid:{color:"rgba(128,128,128,.12)"},ticks:{font:{family:"Vazirmatn",size:10},callback:(v)=>currency ? `${v}M` : v}},x:{grid:{display:false},ticks:{font:{family:"Vazirmatn",size:10}}}}};
}
const doughnutOptions = { responsive:true, maintainAspectRatio:false, cutout:"72%", plugins:{legend:{display:false}} };

function Sales() {
  const data = { labels:["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر"], datasets:[
    {label:"فروش",data:[52,67,61,78,91,83,128],backgroundColor:"rgba(17,24,39,.12)",borderColor:"#111827",fill:true,tension:.35},
    {label:"سود",data:[15,19,17,24,28,25,38],borderColor:"#13a673",fill:false,tension:.35}
  ]};
  return <><PageTitle title="فروش و درآمد" subtitle="روند فروش و سود خالص." action={<button className="btn-main"><i className="bi bi-calendar3"/> این ماه</button>}/><div className="stats-grid"><StatCard icon="bi-cash-stack" label="فروش کل" value={money(128450000)} growth="18.4" tone="blue"/><StatCard icon="bi-graph-up" label="سود خالص" value={money(38650000)} growth="12.8" tone="green"/><StatCard icon="bi-percent" label="حاشیه سود" value="۳۰.۱٪" growth="4.1" tone="purple"/><StatCard icon="bi-arrow-repeat" label="نرخ بازگشت" value="۶.۸٪" growth="1.9" tone="orange"/></div><Panel title="فروش و سود" subtitle="مقایسه در بازه انتخابی"><div className="large-chart"><Line data={data} options={chartOptions(true)}/></div></Panel></>;
}

function Products({ products, setProducts, toast }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("همه");
  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({name:"",category:"کیف",price:"",stock:""});
  const filtered = useMemo(() => products.filter(p => (p.name.includes(query) || p.category.includes(query)) && (filter==="همه" || p.status===filter)), [products,query,filter]);
  const openNew = () => { setEditing(null); setForm({name:"",category:"کیف",price:"",stock:""}); setShow(true); };
  const openEdit = p => { setEditing(p); setForm({name:p.name,category:p.category,price:p.price,stock:p.stock}); setShow(true); };
  const save = e => {
    e.preventDefault();
    if (!form.name || !form.price || form.stock === "") return toast("لطفاً همه فیلدها را کامل کن.","error");
    const item = { id: editing?.id ?? Date.now(), name: form.name, category: form.category, price:Number(form.price), stock:Number(form.stock), sold: editing?.sold ?? 0, status:Number(form.stock) < 5 ? "کمبود موجودی" : "فعال" };
    setProducts(editing ? products.map(p=>p.id===editing.id?item:p) : [item,...products]);
    setShow(false); toast(editing ? "محصول ویرایش شد." : "محصول اضافه شد.");
  };
  const remove = id => { if(confirm("این محصول حذف شود؟")) { setProducts(products.filter(p=>p.id!==id)); toast("محصول حذف شد."); } };
  return <>
    <PageTitle title="محصولات" subtitle={`${number(products.length)} محصول در فروشگاه`} action={<button className="btn-main" onClick={openNew}><i className="bi bi-plus-lg"/> افزودن محصول</button>}/>
    <Panel title="لیست محصولات" subtitle="جستجو و مدیریت موجودی">
      <div className="toolbar"><div className="search-box"><i className="bi bi-search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جستجوی محصول..."/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>همه</option><option>فعال</option><option>کمبود موجودی</option></select></div>
      <div className="table-wrap"><table className="table custom-table"><thead><tr><th>محصول</th><th>دسته‌بندی</th><th>قیمت</th><th>موجودی</th><th>فروش</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td><div className="table-product"><div className="product-thumb">{p.name.slice(0,1)}</div><strong>{p.name}</strong></div></td><td>{p.category}</td><td>{money(p.price)}</td><td>{number(p.stock)}</td><td>{number(p.sold)}</td><td><Status status={p.status}/></td><td><button className="action-btn" onClick={()=>openEdit(p)}><i className="bi bi-pencil"/></button><button className="action-btn danger-btn" onClick={()=>remove(p.id)}><i className="bi bi-trash"/></button></td></tr>)}</tbody></table></div>
    </Panel>
    {show && <Modal title={editing?"ویرایش محصول":"افزودن محصول"} close={()=>setShow(false)}><form onSubmit={save}><Field label="نام محصول"><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></Field><div className="form-grid"><Field label="دسته‌بندی"><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>کیف</option><option>پوشاک</option><option>اکسسوری</option></select></Field><Field label="قیمت"><input type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></Field></div><Field label="موجودی"><input type="number" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></Field><div className="modal-actions"><button type="button" className="btn-outline" onClick={()=>setShow(false)}>انصراف</button><button className="btn-main">{editing?"ذخیره تغییرات":"افزودن محصول"}</button></div></form></Modal>}
  </>;
}

function Orders({ orders, setOrders, toast }) {
  const [q,setQ]=useState(""); const [filter,setFilter]=useState("همه"); const [selected,setSelected]=useState(null);
  const filtered=orders.filter(o=>(o.customer.includes(q)||o.id.includes(q))&&(filter==="همه"||o.status===filter));
  const update=(id,status)=>{setOrders(orders.map(o=>o.id===id?{...o,status}:o));toast("وضعیت سفارش تغییر کرد.");};
  return <><PageTitle title="سفارش‌ها" subtitle={`${number(orders.length)} سفارش ثبت شده`} /><Panel title="مدیریت سفارش‌ها" subtitle="جستجو و فیلتر سفارش‌ها"><div className="toolbar"><div className="search-box"><i className="bi bi-search"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="جستجو با نام یا شماره سفارش..."/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>همه</option><option>تکمیل شده</option><option>در انتظار</option><option>لغو شده</option></select></div><div className="table-wrap"><table className="table custom-table"><thead><tr><th>شماره</th><th>مشتری</th><th>تاریخ</th><th>مبلغ</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>{filtered.map(o=><tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>{o.date}</td><td>{money(o.amount)}</td><td><Status status={o.status}/></td><td><button className="btn-small" onClick={()=>setSelected(o)}>جزئیات</button>{o.status==="در انتظار"&&<button className="btn-small success-btn" onClick={()=>update(o.id,"تکمیل شده")}>تأیید</button>}</td></tr>)}</tbody></table></div></Panel>{selected&&<Modal title={`جزئیات ${selected.id}`} close={()=>setSelected(null)}><div className="detail-list"><div><span>مشتری</span><strong>{selected.customer}</strong></div><div><span>تاریخ</span><strong>{selected.date}</strong></div><div><span>مبلغ</span><strong>{money(selected.amount)}</strong></div><div><span>وضعیت</span><Status status={selected.status}/></div></div></Modal>}</>;
}

function Customers({ customers }) {
  const [q,setQ]=useState("");
  const list=customers.filter(c=>c.name.includes(q)||c.phone.includes(q));
  return <><PageTitle title="مشتری‌ها" subtitle="ارزش و رفتار مشتری‌ها"/><Panel title="لیست مشتری‌ها" subtitle="مشتری‌های فعال فروشگاه"><div className="toolbar"><div className="search-box"><i className="bi bi-search"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="جستجوی مشتری..."/></div></div><div className="table-wrap"><table className="table custom-table"><thead><tr><th>مشتری</th><th>تلفن</th><th>سفارش‌ها</th><th>مجموع خرید</th><th>آخرین خرید</th></tr></thead><tbody>{list.map(c=><tr key={c.id}><td><div className="table-product"><div className="customer-avatar">{c.name.slice(0,1)}</div><strong>{c.name}</strong></div></td><td>{c.phone}</td><td>{number(c.orders)}</td><td>{money(c.spent)}</td><td>{c.last}</td></tr>)}</tbody></table></div></Panel></>;
}

function Expenses({ expenses, setExpenses, toast }) {
  const [show,setShow]=useState(false); const [form,setForm]=useState({title:"",category:"کالا",amount:""}); const total=expenses.reduce((a,b)=>a+b.amount,0);
  const save=e=>{e.preventDefault();if(!form.title||!form.amount)return toast("فیلدها را کامل کن.","error");setExpenses([{id:Date.now(),title:form.title,category:form.category,amount:Number(form.amount),date:"امروز"},...expenses]);setShow(false);setForm({title:"",category:"کالا",amount:""});toast("هزینه ثبت شد.");};
  return <><PageTitle title="هزینه‌ها" subtitle="مدیریت هزینه‌های فروشگاه" action={<button className="btn-main" onClick={()=>setShow(true)}><i className="bi bi-plus-lg"/> ثبت هزینه</button>}/><div className="stats-grid"><StatCard icon="bi-wallet2" label="کل هزینه‌ها" value={money(total)} growth="9.2" tone="orange"/><StatCard icon="bi-bullseye" label="هزینه بازاریابی" value={money(6500000)} growth="4.2" tone="purple"/></div><Panel title="لیست هزینه‌ها" subtitle="هزینه‌های ثبت‌شده"><div className="table-wrap"><table className="table custom-table"><thead><tr><th>عنوان</th><th>دسته</th><th>مبلغ</th><th>تاریخ</th></tr></thead><tbody>{expenses.map(e=><tr key={e.id}><td>{e.title}</td><td>{e.category}</td><td>{money(e.amount)}</td><td>{e.date}</td></tr>)}</tbody></table></div></Panel>{show&&<Modal title="ثبت هزینه" close={()=>setShow(false)}><form onSubmit={save}><Field label="عنوان"><input value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></Field><Field label="دسته"><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>کالا</option><option>بازاریابی</option><option>عملیاتی</option><option>فناوری</option></select></Field><Field label="مبلغ"><input type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></Field><div className="modal-actions"><button type="button" className="btn-outline" onClick={()=>setShow(false)}>انصراف</button><button className="btn-main">ثبت هزینه</button></div></form></Modal>}</>;
}

function Reports() {
  const data={labels:["هفته اول","هفته دوم","هفته سوم","هفته چهارم"],datasets:[{label:"فروش",data:[28,34,31,42],backgroundColor:"#111827",borderRadius:8},{label:"هزینه",data:[16,19,21,18],backgroundColor:"#e7b24e",borderRadius:8}]};
  return <><PageTitle title="گزارش‌ها" subtitle="تصویر کامل‌تری از عملکرد فروشگاه."/><div className="two-col"><Panel title="فروش و هزینه هفتگی" subtitle="مقایسه دوره جاری"><div className="large-chart"><Bar data={data} options={chartOptions(true)}/></div></Panel><Panel title="شاخص‌های رشد" subtitle="مهم‌ترین KPIها"><div className="kpi-list"><div><span>رشد فروش</span><strong>۱۸.۴٪</strong></div><div><span>رشد سود</span><strong>۱۲.۸٪</strong></div><div><span>نرخ تبدیل</span><strong>۴.۶٪</strong></div><div><span>مشتری تکراری</span><strong>۳۸٪</strong></div></div></Panel></div></>;
}

function Settings({ dark, setDark, toast }) {
  return <><PageTitle title="تنظیمات" subtitle="تنظیمات پنل و فروشگاه"/><Panel title="ظاهر" subtitle="تنظیمات ظاهری پنل"><div className="setting-row"><div><strong>حالت تاریک</strong><small>ظاهر پنل را به حالت تاریک تغییر بده.</small></div><button className={`switch ${dark?"on":""}`} onClick={()=>{setDark(!dark);toast(dark?"حالت روشن فعال شد.":"حالت تاریک فعال شد.")}}><span/></button></div></Panel><Panel title="اطلاعات فروشگاه" subtitle="اطلاعات پایه"><div className="form-grid"><Field label="نام فروشگاه"><input defaultValue="codenova Store"/></Field><Field label="ایمیل"><input defaultValue="hello@codenova.example"/></Field></div><button className="btn-main" onClick={()=>toast("تنظیمات ذخیره شد.")}>ذخیره تنظیمات</button></Panel></>;
}

function Field({label,children}) { return <label className="field"><span>{label}</span>{children}</label>; }
function Modal({title,close,children}) { return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&close()}><div className="modal-card"><div className="modal-head"><h3>{title}</h3><button onClick={close}><i className="bi bi-x-lg"/></button></div>{children}</div></div>; }
function ToastStack({notifications}) { return <div className="toast-stack">{notifications.map(n=><div key={n.id} className={`toast-item ${n.type}`}><i className={`bi ${n.type==="error"?"bi-exclamation-circle":"bi-check-circle"}`}/>{n.message}</div>)}</div>; }

export default App;