// import { useLayoutEffect, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../styles/user-message.css';

// const HomeIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//     <path
//       d="m4 10 7-6 7 6v8.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5V10Z"
//       stroke="currentColor"
//       strokeWidth="1.6"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//     <path d="M9.5 20V12h5v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
//   </svg>
// );

// const UserIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//     <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
//     <path
//       d="M6.2 18.4c.7-2.3 2.7-3.9 5.3-3.9s4.6 1.6 5.3 3.9"
//       stroke="currentColor"
//       strokeWidth="1.6"
//       strokeLinecap="round"
//     />
//   </svg>
// );

// const BotIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//     <rect x="5" y="7" width="14" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
//     <path d="M9 17v1.5a3 3 0 0 0 6 0V17" stroke="currentColor" strokeWidth="1.6" />
//     <circle cx="10" cy="12" r="1" fill="currentColor" />
//     <circle cx="14" cy="12" r="1" fill="currentColor" />
//     <path d="M12 4v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
//   </svg>
// );

// const SendIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//     <path d="M4 12 20 5l-4 7 4 7-16-7Z" fill="#ff4c66" />
//   </svg>
// );

// export default function MessagePage() {
//   const navigate = useNavigate();
//   const [messages, setMessages] = useState([
//     { id: 1, from: 'aisha', text: 'how can i help you???' },
//     { id: 2, from: 'me', text: 'how can i help you???' }
//   ]);
//   const [draft, setDraft] = useState('');
//   const bodyRef = useRef(null);
//   const endRef = useRef(null);

//   const handleSend = () => {
//     const text = draft.trim();
//     if (!text) return;
//     const next = { id: Date.now(), from: 'me', text };
//     setMessages((prev) => [...prev, next]);
//     setDraft('');
//   };

//   useLayoutEffect(() => {
//     if (bodyRef.current) {
//       bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
//     }
//     if (endRef.current) {
//       endRef.current.scrollIntoView({ behavior: 'smooth' });
//     }
//     window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
//   }, [messages]);

//   return (
//     <div className="message-page">
//       <header className="msg-hero">
//         <div className="hero-left">
//           <img className="avatar" src="/logo21.png" alt="Aisha Khan" />
//           <div className="hero-meta">
//             <div className="hero-name">Aisha Khan</div>
//             <div className="hero-status">Online .</div>
//           </div>
//         </div>
//       </header>

//       <main className="msg-body" ref={bodyRef}>
//         {messages.map((msg) => (
//           <div className={`bubble-row ${msg.from === 'aisha' ? 'left' : 'right'}`} key={msg.id}>
//             {msg.from === 'aisha' && (
//               <img className="bubble-avatar" src="/logo21.png" alt="Aisha Khan" />
//             )}
//             <div className="bubble">{msg.text}</div>
//             {msg.from !== 'aisha' && (
//               <img className="bubble-avatar" src="/logo_31.png" alt="You" />
//             )}
//           </div>
//         ))}

//         <div className="logo-big">
//           <img src="/logo_13.png" alt="HotTalk logo" />
//         </div>
//         <div ref={endRef} />
//       </main>

//       <div className="msg-input">
//         <input
//           type="text"
//           placeholder="Type your message...."
//           value={draft}
//           onChange={(e) => setDraft(e.target.value)}
//           onKeyDown={(e) => e.key === 'Enter' && handleSend()}
//         />
//         <button type="button" onClick={handleSend} aria-label="Send">
//           <SendIcon />
//         </button>
//       </div>

//       <nav className="msg-nav" aria-label="Primary">
//         <button className="nav-btn" type="button" onClick={() => navigate('/home')}>
//           <HomeIcon />
//           <span>Home</span>
//         </button>
//         <button className="nav-btn" type="button" onClick={() => navigate('/account')}>
//           <UserIcon />
//           <span>Account</span>
//         </button>
//         <button className="nav-btn" type="button" onClick={() => navigate('/chatbot')}>
//           <BotIcon />
//           <span>Assistent</span>
//         </button>
//       </nav>
//     </div>
//   );
// }



import { useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from '../userRouter.jsx';
import { assetPath } from '../utils/assetPath.js';

const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m4 10 7-6 7 6v8.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5V10Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M9.5 20V12h5v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M6.2 18.4c.7-2.3 2.7-3.9 5.3-3.9s4.6 1.6 5.3 3.9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const BotIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="5" y="7" width="14" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M9 17v1.5a3 3 0 0 0 6 0V17" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="10" cy="12" r="1" fill="currentColor" />
    <circle cx="14" cy="12" r="1" fill="currentColor" />
    <path d="M12 4v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12 20 5l-4 7 4 7-16-7Z" fill="#ff4c66" />
  </svg>
);

const profileAvatarSrc = assetPath('logo21.png');
const currentUserAvatarSrc = assetPath('logo_31.png');
const watermarkLogoSrc = assetPath('logo_13.png');

export default function MessagePage() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    { id: 1, from: 'aisha', text: 'how can i help you???' },
    { id: 2, from: 'me', text: 'how can i help you???' }
  ]);

  const [draft, setDraft] = useState('');
  const bodyRef = useRef(null);
  const endRef = useRef(null);

  // ✅ FULL NUMBER + WORD FILTER
  const containsNumberOrWord = (text) => {
    const numberPattern = /\d/;

    const numberWordsPattern = new RegExp(
      "\\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)\\b",
      "i"
    );

    return numberPattern.test(text) || numberWordsPattern.test(text);
  };

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;

    // ❌ BLOCK MESSAGE
    if (containsNumberOrWord(text)) {
      return;
    }

    const next = { id: Date.now(), from: 'me', text };
    setMessages((prev) => [...prev, next]);
    setDraft('');
  };

  useLayoutEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="message-page">
      <header className="msg-hero">
        <div className="hero-left">
          <img className="avatar" src={profileAvatarSrc} alt="Aisha Khan" />
          <div className="hero-meta">
            <div className="hero-name">Aisha Khan</div>
            <div className="hero-status">Online .</div>
          </div>
        </div>
      </header>

      <main className="msg-body" ref={bodyRef}>
        {messages.map((msg) => (
          <div className={`bubble-row ${msg.from === 'aisha' ? 'left' : 'right'}`} key={msg.id}>
            {msg.from === 'aisha' && (
              <img className="bubble-avatar" src={profileAvatarSrc} alt="Aisha Khan" />
            )}
            <div className="bubble">{msg.text}</div>
            {msg.from !== 'aisha' && (
              <img className="bubble-avatar" src={currentUserAvatarSrc} alt="You" />
            )}
          </div>
        ))}

        <div className="logo-big">
          <img src={watermarkLogoSrc} alt="HotTalk logo" />
        </div>
        <div ref={endRef} />
      </main>

      <div className="msg-input">
        <input
          type="text"
          placeholder="Type your message...."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button type="button" onClick={handleSend} aria-label="Send">
          <SendIcon />
        </button>
      </div>

      <nav className="msg-nav" aria-label="Primary">
        <button className="nav-btn" type="button" onClick={() => navigate('/home')}>
          <HomeIcon />
          <span>Home</span>
        </button>
        <button className="nav-btn" type="button" onClick={() => navigate('/account')}>
          <UserIcon />
          <span>Account</span>
        </button>
        <button className="nav-btn" type="button" onClick={() => navigate('/chatbot')}>
          <BotIcon />
          <span>Assistent</span>
        </button>
      </nav>
    </div>
  );
}
