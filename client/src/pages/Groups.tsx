import { useMemo, useState, type FormEvent } from "react";
import Navbar from "../components/shared/Navbar";
import "./Groups.css";

type Message = { id: number; author: string; text: string; time: string; mine?: boolean };
type Group = { id: number; name: string; topic: string; members: number; active: string; initials: string; color: string; messages: Message[] };

const initialGroups: Group[] = [
  { id: 1, name: "جروب مذاكرة الفرونت إند", topic: "Frontend Development", members: 12, active: "نشط الآن", initials: "FE", color: "violet", messages: [
    { id: 1, author: "سارة أحمد", text: "يا جماعة، حد خلص جزء الـ React Hooks؟", time: "10:24 ص" },
    { id: 2, author: "أنت", text: "بدأت فيه، useEffect محتاج تركيز شوية 😅", time: "10:26 ص", mine: true },
    { id: 3, author: "محمد علي", text: "أنا لخصت أهم النقاط، هبعتهالكم هنا.", time: "10:28 ص" },
    { id: 4, author: "سارة أحمد", text: "تسلم يا محمد! مستنيين الملخص 🙌", time: "10:30 ص" },
  ]},
  { id: 2, name: "مشروع التخرج - Skillio", topic: "Graduation Project", members: 8, active: "آخر ظهور منذ 5 دقائق", initials: "SK", color: "blue", messages: [
    { id: 1, author: "أحمد محمود", text: "هنراجع تقسيمة التاسكات في الاجتماع الجاي.", time: "09:15 ص" },
    { id: 2, author: "أنت", text: "تمام، هجهز تحديث الجزء بتاعي.", time: "09:18 ص", mine: true },
  ]},
  { id: 3, name: "حل مسائل C++", topic: "Programming", members: 18, active: "آخر ظهور منذ ساعة", initials: "C+", color: "orange", messages: [
    { id: 1, author: "عمر خالد", text: "حد عنده فكرة عن حل المسألة دي؟", time: "أمس" },
  ]},
];

function Groups() {
  const [groups, setGroups] = useState(initialGroups);
  const [activeId, setActiveId] = useState(1);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const activeGroup = groups.find((group) => group.id === activeId) ?? groups[0];
  const filteredGroups = useMemo(() => groups.filter((group) => group.name.includes(search) || group.topic.toLowerCase().includes(search.toLowerCase())), [groups, search]);

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;
    setGroups((current) => current.map((group) => group.id === activeId ? {
      ...group,
      messages: [...group.messages, { id: Date.now(), author: "أنت", text, time: new Intl.DateTimeFormat("ar-EG", { hour: "2-digit", minute: "2-digit" }).format(new Date()), mine: true }],
    } : group));
    setMessage("");
  };

  return (
    <>
      <Navbar />
      <main className="groups-page" dir="rtl">
        <div className="groups-heading">
          <div><span className="groups-eyebrow">مجتمعك الدراسي</span><h1>جروباتي</h1><p>اتواصل مع فريقك، وشارك أفكارك وخليك دايمًا في الصورة.</p></div>
          <button className="groups-create" type="button" onClick={() => window.alert("إنشاء الجروب هيتاح بعد ربط الـ API.")}>＋ إنشاء جروب جديد</button>
        </div>

        <section className="groups-workspace" aria-label="محادثات الجروبات">
          <aside className="groups-sidebar">
            <div className="groups-sidebar-top"><div><h2>المحادثات</h2><span>{groups.length} جروبات</span></div><button type="button" aria-label="خيارات">•••</button></div>
            <label className="groups-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="دور على جروب..." /></label>
            <div className="groups-list">
              {filteredGroups.map((group) => {
                const last = group.messages[group.messages.length - 1];
                return <button type="button" key={group.id} className={`group-row ${activeId === group.id ? "selected" : ""}`} onClick={() => setActiveId(group.id)}>
                  <span className={`group-avatar ${group.color}`}>{group.initials}</span>
                  <span className="group-row-copy"><span className="group-row-title">{group.name}</span><span className="group-row-last">{last?.text}</span></span>
                  <span className="group-row-meta"><span>{last?.time}</span>{group.id === 1 && <i>2</i>}</span>
                </button>;
              })}
              {filteredGroups.length === 0 && <p className="groups-empty-search">مفيش جروبات مطابقة للبحث.</p>}
            </div>
            <div className="groups-sidebar-footer"><span className="online-dot" /> أنت متصل دلوقتي</div>
          </aside>

          <section className="group-conversation">
            <header className="conversation-header">
              <span className={`group-avatar ${activeGroup.color}`}>{activeGroup.initials}</span>
              <div className="conversation-title"><h2>{activeGroup.name}</h2><p><span className="online-dot" /> {activeGroup.members} عضو · {activeGroup.active}</p></div>
              <div className="conversation-actions"><button type="button" aria-label="بحث">⌕</button><button type="button" aria-label="معلومات الجروب">ⓘ</button><button type="button" aria-label="المزيد">•••</button></div>
            </header>
            <div className="conversation-topic"><span>✦</span> أهلاً بيكم في جروب <strong>{activeGroup.name}</strong> — خلي النقاش دايمًا مفيد ومحترم 💜</div>
            <div className="messages-area">
              <div className="messages-date"><span>اليوم</span></div>
              {activeGroup.messages.map((item) => <article className={`chat-message ${item.mine ? "mine" : ""}`} key={item.id}>
                {!item.mine && <span className="message-avatar">{item.author.slice(0, 1)}</span>}
                <div className="message-content">{!item.mine && <strong>{item.author}</strong>}<div className="message-bubble">{item.text}</div><time>{item.time}</time></div>
              </article>)}
            </div>
            <form className="message-composer" onSubmit={sendMessage}>
              <button className="composer-attach" type="button" aria-label="إرفاق ملف" onClick={() => window.alert("إرفاق الملفات هيتفعل مع ربط خدمة المحادثة.")}>＋</button>
              <input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="اكتب رسالتك هنا..." aria-label="اكتب رسالتك" />
              <button className="composer-emoji" type="button" aria-label="إيموجي" onClick={() => setMessage((value) => value + " 💜")}>☺</button>
              <button className="composer-send" type="submit" disabled={!message.trim()} aria-label="إرسال الرسالة">➤</button>
            </form>
          </section>

          <aside className="group-details">
            <div className={`details-avatar ${activeGroup.color}`}>{activeGroup.initials}</div>
            <h2>{activeGroup.name}</h2><p>{activeGroup.topic}</p>
            <div className="details-stats"><div><strong>{activeGroup.members}</strong><span>الأعضاء</span></div><div><strong>عام</strong><span>نوع الجروب</span></div></div>
            <div className="details-divider" />
            <div className="details-section-title"><h3>عن الجروب</h3><button type="button" aria-label="تعديل">✎</button></div>
            <p className="details-description">مكان نتشارك فيه المعرفة، نحل المشاكل، ونساعد بعض عشان نحقق أهدافنا.</p>
            <div className="details-divider" />
            <div className="details-section-title"><h3>الأعضاء</h3><span>{activeGroup.members}</span></div>
            <div className="member-line"><span className="member-avatar">م</span><span><strong>محمد علي</strong><small>الأدمن</small></span><b className="admin-badge">أدمن</b></div>
            <div className="member-line"><span className="member-avatar member-two">س</span><span><strong>سارة أحمد</strong><small>عضو</small></span></div>
            <div className="member-line"><span className="member-avatar member-three">ع</span><span><strong>عمر خالد</strong><small>عضو</small></span></div>
            <button className="all-members" type="button">عرض كل الأعضاء <span>←</span></button>
            <button className="leave-group" type="button" onClick={() => window.alert("مغادرة الجروب هتتاح بعد ربط الـ API.")}>↪ مغادرة الجروب</button>
          </aside>
        </section>
        <p className="groups-demo-note">واجهة تجريبية — الرسائل والأعضاء المعروضين بيانات للعرض فقط، ولسه محتاجين ربطها بالـ Backend و SignalR.</p>
      </main>
    </>
  );
}

export default Groups;
