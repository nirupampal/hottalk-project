// // import { useEffect, useMemo, useState } from 'react'
// // import './Dashboard.css'
// // import { useSharedBroadcastMessages } from '../sharedBroadcastMessages.js'
// // import { useSharedReports } from '../sharedReports.js'
// // import { profileAPI, userManagementAPI } from '../api.js'

// // const DASHBOARD_PRESENCE_REFRESH_MS = 10 * 1000

// // const memberSeed = [
// //   { name: 'George Lindelof', email: 'carlsen@armand.no', phone: '+91 9876 XXXX 10', status: 'Active' },
// //   { name: 'Eric Dyer', email: 'cristoffer.ajer@lone.no', phone: '+91 9876 XXXX 11', status: 'Active' },
// //   { name: 'Haitam Alassami', email: 'haitam@gmail.com', phone: '+91 9876 XXXX 12', status: 'Active' },
// //   { name: 'Michael Campbel', email: 'campb@hotmail.com', phone: '+91 9876 XXXX 13', status: 'Inactive' },
// //   { name: 'Ashley Williams', email: 'williams.ash@gneil.com', phone: '+91 9876 XXXX 14', status: 'Active' },
// //   { name: 'Vanessa Paradi', email: 'paradi_van@google.com', phone: '+91 9876 XXXX 15', status: 'Active' },
// //   { name: 'Lora Palmer', email: 'lora.palm@gmail.com', phone: '+91 9876 XXXX 16', status: 'Active' },
// //   { name: 'Christy Newborn', email: 'chris@amazon.com', phone: '+91 9876 XXXX 17', status: 'Inactive' },
// //   { name: 'Nick Jackel', email: 'jackel12148@google.com', phone: '+91 9876 XXXX 18', status: 'Active' },
// //   { name: 'Tora Laundren', email: 'tora.ln@gmail.com', phone: '+91 9876 XXXX 19', status: 'Active' },
// //   { name: 'Malisha Manis', email: 'manisha@hotmail.com', phone: '+91 9876 XXXX 20', status: 'Active' },
// // ]

// // const transactionTotals = [
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// // ]

// // const callCounts = [
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// //   0,
// // ]

// // const visiblePhoneNumbers = [
// //   '+91 98765 43210',
// //   '+91 98765 43211',
// //   '+91 98765 43212',
// //   '+91 98765 43213',
// //   '+91 98765 43214',
// //   '+91 98765 43215',
// //   '+91 98765 43216',
// //   '+91 98765 43217',
// //   '+91 98765 43218',
// //   '+91 98765 43219',
// //   '+91 98765 43220',
// // ]

// // const userPanelDemoSeed = [
// //   { id: 'user-panel-1', userId: 'UP1001', name: 'Paula Roy', phone: '+91 90010 12001', status: 'Active' },
// //   { id: 'user-panel-2', userId: 'UP1002', name: 'Arpit Sen', phone: '+91 90010 12002', status: 'Active' },
// //   { id: 'user-panel-3', userId: 'UP1003', name: 'Naina Dutta', phone: '+91 90010 12003', status: 'Blocked' },
// //   { id: 'user-panel-4', userId: 'UP1004', name: 'Rahul Das', phone: '+91 90010 12004', status: 'Active' },
// //   { id: 'user-panel-5', userId: 'UP1005', name: 'Sonia Paul', phone: '+91 90010 12005', status: 'Active' },
// //   { id: 'user-panel-6', userId: 'UP1006', name: 'Karan Mitra', phone: '+91 90010 12006', status: 'Blocked' },
// //   { id: 'user-panel-7', userId: 'UP1007', name: 'Megha Nandi', phone: '+91 90010 12007', status: 'Active' },
// //   { id: 'user-panel-8', userId: 'UP1008', name: 'Tuhin Pal', phone: '+91 90010 12008', status: 'Active' },
// //   { id: 'user-panel-9', userId: 'UP1009', name: 'Ishita Bose', phone: '+91 90010 12009', status: 'Blocked' },
// //   { id: 'user-panel-10', userId: 'UP1010', name: 'Rohit Kar', phone: '+91 90010 12010', status: 'Active' },
// // ]

// // const reportDemoRows = [
// //   {
// //     id: 'report-1',
// //     userId: 'RP2001',
// //     name: 'Riya Sharma',
// //     phone: '+91 90111 22001',
// //     email: 'riya.report@gmail.com',
// //     report: 'Spam profile activity was reported during chat onboarding.',
// //   },
// //   {
// //     id: 'report-2',
// //     userId: 'RP2002',
// //     name: 'Arpan Ghosh',
// //     phone: '+91 90111 22002',
// //     email: 'arpan.report@gmail.com',
// //     report: 'User shared repeated abusive messages in the support channel.',
// //   },
// //   {
// //     id: 'report-3',
// //     userId: 'RP2003',
// //     name: 'Sneha Paul',
// //     phone: '+91 90111 22003',
// //     email: 'sneha.report@gmail.com',
// //     report: 'A fake payment confirmation screenshot was submitted for review.',
// //   },
// //   {
// //     id: 'report-4',
// //     userId: 'RP2004',
// //     name: 'Kunal Dey',
// //     phone: '+91 90111 22004',
// //     email: 'kunal.report@gmail.com',
// //     report: 'Multiple account login attempts triggered a manual safety report.',
// //   },
// //   {
// //     id: 'report-5',
// //     userId: 'RP2005',
// //     name: 'Puja Das',
// //     phone: '+91 90111 22005',
// //     email: 'puja.report@gmail.com',
// //     report: 'Profile details mismatch was flagged during account verification.',
// //   },
// //   {
// //     id: 'report-6',
// //     userId: 'RP2006',
// //     name: 'Milan Kar',
// //     phone: '+91 90111 22006',
// //     email: 'milan.report@gmail.com',
// //     report: 'Repeated call-spam activity was reported by multiple users in one day.',
// //   },
// //   {
// //     id: 'report-7',
// //     userId: 'RP2007',
// //     name: 'Ankita Ghosh',
// //     phone: '+91 90111 22007',
// //     email: 'ankita.report@gmail.com',
// //     report: 'Account photo and identity details did not match during profile review.',
// //   },
// //   {
// //     id: 'report-8',
// //     userId: 'RP2008',
// //     name: 'Debojit Naha',
// //     phone: '+91 90111 22008',
// //     email: 'debojit.report@gmail.com',
// //     report: 'User requested an off-platform payment and triggered a safety escalation.',
// //   },
// //   {
// //     id: 'report-9',
// //     userId: 'RP2009',
// //     name: 'Nusrat Ali',
// //     phone: '+91 90111 22009',
// //     email: 'nusrat.report@gmail.com',
// //     report: 'Harassment complaint was submitted after repeated unwanted messages.',
// //   },
// //   {
// //     id: 'report-10',
// //     userId: 'RP2010',
// //     name: 'Sourav Paul',
// //     phone: '+91 90111 22010',
// //     email: 'sourav.report@gmail.com',
// //     report: 'Wallet transaction screenshots were reported as manipulated by support staff.',
// //   },
// //   {
// //     id: 'report-11',
// //     userId: 'RP2011',
// //     name: 'Priyanka Dey',
// //     phone: '+91 90111 22011',
// //     email: 'priyanka.report@gmail.com',
// //     report: 'KYC document upload failed validation and was sent for manual investigation.',
// //   },
// //   {
// //     id: 'report-12',
// //     userId: 'RP2012',
// //     name: 'Imran Khan',
// //     phone: '+91 90111 22012',
// //     email: 'imran.report@gmail.com',
// //     report: 'User was flagged for creating duplicate accounts using similar contact details.',
// //   },
// //   {
// //     id: 'report-13',
// //     userId: 'RP2013',
// //     name: 'Shreya Mitra',
// //     phone: '+91 90111 22013',
// //     email: 'shreya.report@gmail.com',
// //     report: 'A refund dispute was reported after a failed premium feature activation.',
// //   },
// //   {
// //     id: 'report-14',
// //     userId: 'RP2014',
// //     name: 'Rakesh Das',
// //     phone: '+91 90111 22014',
// //     email: 'rakesh.report@gmail.com',
// //     report: 'The moderation queue received several reports for threatening language.',
// //   },
// //   {
// //     id: 'report-15',
// //     userId: 'RP2015',
// //     name: 'Monika Roy',
// //     phone: '+91 90111 22015',
// //     email: 'monika.report@gmail.com',
// //     report: 'A suspicious login location alert was escalated as a security report.',
// //   },
// // ]

// // const initialMembers = memberSeed.map((member, idx) => ({
// //   ...member,
// //   userId: `HT${String(idx + 1).padStart(4, '0')}`,
// //   avatarUrl: '',
// //   visiblePhone: visiblePhoneNumbers[idx],
// //   totalTransactions: transactionTotals[idx],
// //   numberOfCalls: callCounts[idx],
// //   agencyPanelEmail: buildAgencyUserPanelEmail(idx),
// //   adminPanelEmail: buildAdminUserPanelEmail(idx),
// // }))

// // const buildMaskedPhone = (countryCode, phone) => {
// //   const digits = String(phone || '').replace(/\D/g, '')
// //   if (!digits) return ''
// //   const ccDigits = String(countryCode || '').replace(/\D/g, '')
// //   const cc = ccDigits ? `+${ccDigits}` : ''
// //   const base = digits.length > 10 ? digits.slice(-10) : digits
// //   const first4 = base.slice(0, 4)
// //   const last2 = base.slice(-2)
// //   return `${cc} ${first4} XXXX ${last2}`.trim()
// // }

// // const buildFullPhone = (countryCode, phone) => {
// //   if (!phone) return ''
// //   const raw = String(phone)
// //   if (raw.trim().startsWith('+')) return raw
// //   const ccDigits = String(countryCode || '').replace(/\D/g, '')
// //   const cc = ccDigits ? `+${ccDigits} ` : ''
// //   return `${cc}${raw}`.trim()
// // }

// // const resolveDisplayName = (user) => {
// //   const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim()
// //   return fullName || user.username || user.email || 'User'
// // }

// // function buildAgencyUserPanelEmail(idx) {
// //   return 'paularpitXXXX@gmail.com'
// // }

// // function buildAdminUserPanelEmail() {
// //   return 'paularpita481@gmail.com'
// // }

// // function buildTransactionHistoryEntries(member, idx) {
// //   const source = String(member?.userId || member?.email || idx + 1)
// //   const seed = Array.from(source).reduce((sum, char) => sum + char.charCodeAt(0), 0)

// //   return Array.from({ length: 65 }, (_, entryIdx) => {
// //     const date = new Date(2026, 2, 27 - ((seed + entryIdx * 3) % 18))
// //     const formattedDate = new Intl.DateTimeFormat('en-IN', {
// //       day: '2-digit',
// //       month: 'short',
// //       year: 'numeric',
// //     }).format(date)
// //     const transactionId = `TXN-${String(seed % 10000).padStart(4, '0')}-${String(entryIdx + 1).padStart(2, '0')}`
// //     const amount = 450 + ((seed * (entryIdx + 2)) % 3600)

// //     return {
// //       date: formattedDate,
// //       transactionId,
// //       amount: `Rs. ${new Intl.NumberFormat('en-IN').format(amount)}`,
// //     }
// //   })
// // }

// // function buildUserPanelRows(showAdminColumns) {
// //   return userPanelDemoSeed.map((user, idx) => ({
// //     ...user,
// //     avatarUrl: '',
// //     visiblePhone: user.phone,
// //     blocked: String(user.status || '').toLowerCase() === 'blocked',
// //     onlineStatus: 'Offline',
// //     agencyPanelEmail: buildAgencyUserPanelEmail(idx),
// //     adminPanelEmail: buildAdminUserPanelEmail(idx),
// //     totalTransactions: 0,
// //     numberOfCalls: 0,
// //     email: `userpanel${idx + 1}@demo.local`,
// //   }))
// // }

// // const mapAppUsersToUserPanelRows = (users = []) =>
// //   users.map((user, idx) => ({
// //     id: user._id,
// //     userId: user.userId || `UP${String(idx + 1).padStart(4, '0')}`,
// //     name: user.name || resolveDisplayName(user),
// //     phone: buildMaskedPhone(user.countryCode, user.phone),
// //     visiblePhone:
// //       buildFullPhone(user.countryCode, user.phone) ||
// //       buildMaskedPhone(user.countryCode, user.phone),
// //     avatarUrl: user.avatar || '',
// //     blocked: Boolean(user.blocked),
// //     onlineStatus: user.blocked ? 'Offline' : user.isOnline ? 'Online' : 'Offline',
// //     lastSeenAt: user.lastSeenAt || null,
// //     status: user.blocked ? 'Blocked' : 'Active',
// //     totalTransactions: 0,
// //     numberOfCalls: 0,
// //     email: user.email || `userpanel${idx + 1}@hottalk.in`,
// //     agencyPanelEmail: user.email || buildAgencyUserPanelEmail(idx),
// //     adminPanelEmail: user.email || buildAdminUserPanelEmail(idx),
// //     points: typeof user.points === 'number' ? user.points : 0,
// //   }))

// // const getMemberKey = (member) => member?.id || member?.userId || member?.email

// // const mapUsersToMembers = (users = []) =>
// //   users.map((user, idx) => {
// //       const totalTransactions = transactionTotals[idx % transactionTotals.length] ?? 0
// //       const numberOfCalls = callCounts[idx % callCounts.length] ?? 0
// //     return {
// //       id: user._id,
// //       userId: user.username || `HT${String(idx + 1).padStart(4, '0')}`,
// //       name: resolveDisplayName(user),
// //       email: user.email || `user${idx + 1}@hottalk.in`,
// //       phone: buildMaskedPhone(user.countryCode, user.phone),
// //       visiblePhone: buildFullPhone(user.countryCode, user.phone) || buildMaskedPhone(user.countryCode, user.phone),
// //       avatarUrl: user.avatar || '',
// //       blocked: Boolean(user.blocked),
// //       onlineStatus: user.blocked ? 'Offline' : user.isOnline ? 'Online' : 'Offline',
// //       lastSeenAt: user.lastSeenAt || null,
// //       status: user.blocked ? 'Blocked' : 'Active',
// //       totalTransactions,
// //       numberOfCalls,
// //       walletBalance: typeof user.walletBalance === 'number' ? user.walletBalance : 0,
// //       points: typeof user.points === 'number' ? user.points : 0,
// //       agencyPanelEmail: buildAgencyUserPanelEmail(idx),
// //       adminPanelEmail: buildAdminUserPanelEmail(idx),
// //     }
// //   })

// // const initialsFor = (name) =>
// //   name
// //     .split(' ')
// //     .slice(0, 2)
// //     .map((part) => part[0] || '')
// //     .join('')
// //     .toUpperCase()

// // const getPresenceState = (status) => {
// //   const normalizedStatus = String(status || '').trim().toLowerCase()
// //   const isOnline = normalizedStatus === 'active' || normalizedStatus === 'online' || normalizedStatus === 'true'

// //   return {
// //     label: isOnline ? 'Online' : 'Offline',
// //     className: isOnline ? 'status--online' : 'status--offline',
// //   }
// // }

// // function Avatar({ name, avatarUrl }) {
// //   const colors = ['#7f6cf3', '#52b4d3', '#f58f7c', '#6abf69', '#d980d4']
// //   const color = colors[name.length % colors.length]
// //   if (avatarUrl) {
// //     return (
// //       <div className="avatar" style={{ backgroundColor: color }}>
// //         <img
// //           src={avatarUrl}
// //           alt={name}
// //           style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
// //         />
// //       </div>
// //     )
// //   }
// //   return (
// //     <div className="avatar" style={{ backgroundColor: color }}>
// //       {initialsFor(name)}
// //     </div>
// //   )
// // }

// // const ActionIcons = ({ onDelete, onBlock, onShow, isBlocked, showViewAction = true }) => (
// //   <div className="actions-row" aria-label="Actions">
// //     <button className="icon-btn" title={isBlocked ? 'Unblock' : 'Block'} onClick={onBlock} type="button">
// //       <svg viewBox="0 0 24 24" aria-hidden="true">
// //         <circle cx="12" cy="12" r="9" />
// //         <path d="m7 7 10 10" />
// //       </svg>
// //     </button>
// //     <button className="icon-btn" title="Delete" onClick={onDelete} type="button">
// //       <svg viewBox="0 0 24 24" aria-hidden="true">
// //         <path d="M19 6 5 6" />
// //         <path d="M10 11v6" />
// //         <path d="M14 11v6" />
// //         <path d="m8 6 .8-2h6.4l.8 2" />
// //         <path d="M18 6v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V6" />
// //       </svg>
// //     </button>
// //     {showViewAction ? (
// //       <button className="icon-btn" title="Show" onClick={onShow} type="button">
// //         <svg viewBox="0 0 24 24" aria-hidden="true">
// //           <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
// //           <circle cx="12" cy="12" r="2.8" />
// //         </svg>
// //       </button>
// //     ) : null}
// //   </div>
// // )

// // const TransactionIconButton = ({ onClick }) => (
// //   <button className="icon-btn table-icon-button" title="Transactions" type="button" onClick={onClick}>
// //     <svg viewBox="0 0 24 24" aria-hidden="true">
// //       <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
// //       <circle cx="12" cy="12" r="2.8" />
// //     </svg>
// //   </button>
// // )

// // function ReportDetailsModal({ row, onClose, title }) {
// //   if (!row) return null

// //   return (
// //     <div
// //       className="report-modal"
// //       role="dialog"
// //       aria-modal="true"
// //       aria-labelledby="report-modal-title"
// //       onClick={onClose}
// //     >
// //       <div className="report-modal-card" onClick={(event) => event.stopPropagation()}>
// //         <div className="report-modal-header">
// //           <div className="report-modal-title-wrap">
// //             <span className="report-modal-badge">{title}</span>
// //             <h3 id="report-modal-title">User Report Details</h3>
// //             <p>Showing the selected report for {row.name}.</p>
// //           </div>
// //           <button className="report-modal-close" type="button" onClick={onClose} aria-label="Close report details">
// //             Close
// //           </button>
// //         </div>

// //         <div className="report-modal-meta">
// //           <div className="report-modal-meta-item">
// //             <span className="report-modal-meta-label">User ID</span>
// //             <strong className="report-modal-meta-value">{row.userId}</strong>
// //           </div>
// //           <div className="report-modal-meta-item">
// //             <span className="report-modal-meta-label">Phone No</span>
// //             <strong className="report-modal-meta-value">{row.phone}</strong>
// //           </div>
// //           <div className="report-modal-meta-item">
// //             <span className="report-modal-meta-label">Name</span>
// //             <strong className="report-modal-meta-value">{row.name}</strong>
// //           </div>
// //           <div className="report-modal-meta-item">
// //             <span className="report-modal-meta-label">Email</span>
// //             <strong className="report-modal-meta-value">{row.email}</strong>
// //           </div>
// //         </div>

// //         <div className="report-modal-body">
// //           <span className="report-modal-body-label">Report</span>
// //           <p>{row.report}</p>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // const formatBroadcastTime = (value) => {
// //   try {
// //     return new Intl.DateTimeFormat('en-IN', {
// //       dateStyle: 'medium',
// //       timeStyle: 'short',
// //     }).format(new Date(value))
// //   } catch {
// //     return 'Just now'
// //   }
// // }

// // function MessagePanel({ source, title }) {
// //   const [draft, setDraft] = useState('')
// //   const [messages, appendMessage] = useSharedBroadcastMessages()

// //   const sentMessages = messages
// //     .filter((message) => message.source === source)
// //     .slice()
// //     .sort((left, right) => right.createdAt - left.createdAt)

// //   const handleSend = () => {
// //     const trimmed = draft.trim()
// //     if (!trimmed) {
// //       return
// //     }

// //     appendMessage({
// //       source,
// //       text: trimmed,
// //     })
// //     setDraft('')
// //   }

// //   return (
// //     <div className="broadcast-layout">
// //       <section className={`broadcast-compose broadcast-compose--${source}`}>
// //         <div className="broadcast-section-head">
// //           <span className="broadcast-badge">{title}</span>
// //           <h2>{title} Broadcast</h2>
// //           <p>Send a one-way message that appears on every user assistant page.</p>
// //         </div>

// //         <label className="broadcast-label" htmlFor={`${source}-broadcast-message`}>
// //           Message
// //         </label>
// //         <textarea
// //           id={`${source}-broadcast-message`}
// //           className="broadcast-textarea"
// //           placeholder={`Write a ${title.toLowerCase()} update for all users...`}
// //           value={draft}
// //           onChange={(event) => setDraft(event.target.value)}
// //         />

// //         <div className="broadcast-actions">
// //           <p className="broadcast-note">
// //             User replies stay on the user assistant page and do not appear here.
// //           </p>
// //           <button className="broadcast-send" type="button" onClick={handleSend}>
// //             Send To All Users
// //           </button>
// //         </div>
// //       </section>

// //       <section className="broadcast-feed">
// //         <div className="broadcast-section-head">
// //           <span className="broadcast-badge broadcast-badge--soft">Sent History</span>
// //           <h2>Recent Messages</h2>
// //           <p>Only {title.toLowerCase()} broadcasts are shown on this page.</p>
// //         </div>

// //         <div className="broadcast-list">
// //           {sentMessages.length ? (
// //             sentMessages.map((message) => (
// //               <article key={message.id} className="broadcast-item">
// //                 <div className="broadcast-item-top">
// //                   <span className="broadcast-item-source">{title}</span>
// //                   <time className="broadcast-item-time">{formatBroadcastTime(message.createdAt)}</time>
// //                 </div>
// //                 <p className="broadcast-item-text">{message.text}</p>
// //               </article>
// //             ))
// //           ) : (
// //             <div className="broadcast-empty">
// //               No {title.toLowerCase()} broadcast has been sent yet.
// //             </div>
// //           )}
// //         </div>
// //       </section>
// //     </div>
// //   )
// // }

// // function DashboardPage({
// //   StorageComponent,
// //   showAdminColumns = false,
// //   authUser = null,
// //   onShowUser = () => {},
// //   onOpenMessages = () => {},
// //   onLogout = () => {},
// //   onBackToMembers = () => {},
// //   view = 'dashboard',
// //   selectedUser = null,
// // }) {
// //   const [rows, setRows] = useState([])
// //   const [userPanelRows, setUserPanelRows] = useState(() => buildUserPanelRows(showAdminColumns))
// //   const [blocked, setBlocked] = useState(new Set())
// //   const [isDashboardMenuOpen, setIsDashboardMenuOpen] = useState(false)
// //   const [isReportView, setIsReportView] = useState(false)
// //   const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
// //   const [transactionHistoryState, setTransactionHistoryState] = useState(null)
// //   const [selectedReportRow, setSelectedReportRow] = useState(null)
// //   const [selectedPanel, setSelectedPanel] = useState(() => (view === 'storage' ? 'host' : null))
// //   const submittedReportRows = useSharedReports()
// //   const reportRows = useMemo(
// //     () => [...submittedReportRows, ...reportDemoRows],
// //     [submittedReportRows],
// //   )
// //   const reportNavLabel = 'View report'
// //   const messageNavLabel = showAdminColumns ? 'Admin message' : 'Agency message'
// //   const totalMembers = rows.length
// //   const isMessageView = view === 'messages'
// //   const isHostPanelActive = !isReportView && (view === 'storage' || (view === 'dashboard' && selectedPanel === 'host'))
// //   const isUserPanelActive = !isReportView && view === 'dashboard' && selectedPanel === 'user'
// //   const isTransactionHistoryView = showAdminColumns && isUserPanelActive && Boolean(transactionHistoryState)
// //   const shouldShowMembersTable = isHostPanelActive || isUserPanelActive
// //   const isDashboardMenuVisible = !isReportView && (isDashboardMenuOpen || (!isMessageView && selectedPanel !== null))
// //   const activeNav = isMessageView ? messageNavLabel : isReportView ? reportNavLabel : 'Dashboard'
// //   const topbarTitle = view === 'storage'
// //     ? 'View'
// //     : isMessageView
// //       ? messageNavLabel
// //       : isReportView
// //         ? reportNavLabel
// //         : isTransactionHistoryView
// //           ? 'Transaction History'
// //           : isHostPanelActive
// //             ? 'Host Panel'
// //             : isUserPanelActive
// //               ? 'User Panel'
// //               : 'Dashboard'
// //   const showUserPanelEmailColumn = isUserPanelActive
// //   const showUserPanelTransactionsColumn = showAdminColumns && isUserPanelActive
// //   const showUserStatusColumn = isUserPanelActive
// //   const showHostTransactionColumns = showAdminColumns && isHostPanelActive
// //   const showStatusColumn = isHostPanelActive
// //   const showViewAction = isHostPanelActive
// //   const selectedTransactionMember = transactionHistoryState?.member || null
// //   const transactionHistoryEntries = transactionHistoryState?.entries || []
// //   const totalUserPanelRows = userPanelRows.length
// //   const reportModalTitle = showAdminColumns ? 'Admin report' : 'Agency report'

// //   useEffect(() => {
// //     if (view === 'storage') {
// //       setSelectedPanel('host')
// //       setIsReportView(false)
// //       setTransactionHistoryState(null)
// //     }
// //     setSelectedReportRow(null)
// //     setIsMobileSidebarOpen(false)
// //   }, [view])

// //   useEffect(() => {
// //     setUserPanelRows(buildUserPanelRows(showAdminColumns))
// //   }, [showAdminColumns])

// //   useEffect(() => {
// //     let isActive = true

// //     const loadUserPanelRows = async (fallbackToSeed = false) => {
// //       try {
// //         const data = await userManagementAPI.getAllUsers()
// //         if (!isActive) return

// //         if (data?.success && Array.isArray(data.users) && data.users.length) {
// //           setUserPanelRows(mapAppUsersToUserPanelRows(data.users))
// //         } else if (fallbackToSeed) {
// //           setUserPanelRows(buildUserPanelRows(showAdminColumns))
// //         }
// //       } catch {
// //         if (!isActive || !fallbackToSeed) return
// //         setUserPanelRows(buildUserPanelRows(showAdminColumns))
// //       }
// //     }

// //     loadUserPanelRows(true)

// //     const interval = window.setInterval(() => {
// //       loadUserPanelRows(false)
// //     }, DASHBOARD_PRESENCE_REFRESH_MS)

// //     return () => {
// //       isActive = false
// //       window.clearInterval(interval)
// //     }
// //   }, [showAdminColumns])

// //   useEffect(() => {
// //     const handleResize = () => {
// //       if (window.innerWidth > 900) {
// //         setIsMobileSidebarOpen(false)
// //       }
// //     }

// //     window.addEventListener('resize', handleResize)
// //     return () => {
// //       window.removeEventListener('resize', handleResize)
// //     }
// //   }, [])

// //   useEffect(() => {
// //     if (!isMobileSidebarOpen) return undefined

// //     const handleKeyDown = (event) => {
// //       if (event.key === 'Escape') {
// //         setIsMobileSidebarOpen(false)
// //       }
// //     }

// //     const previousBodyOverflow = document.body.style.overflow

// //     if (window.innerWidth <= 900) {
// //       document.body.style.overflow = 'hidden'
// //     }

// //     document.addEventListener('keydown', handleKeyDown)

// //     return () => {
// //       document.body.style.overflow = previousBodyOverflow
// //       document.removeEventListener('keydown', handleKeyDown)
// //     }
// //   }, [isMobileSidebarOpen])

// //   useEffect(() => {
// //     if (!selectedReportRow) return undefined

// //     const handleKeyDown = (event) => {
// //       if (event.key === 'Escape') {
// //         setSelectedReportRow(null)
// //       }
// //     }

// //     const previousBodyOverflow = document.body.style.overflow
// //     document.body.style.overflow = 'hidden'
// //     document.addEventListener('keydown', handleKeyDown)

// //     return () => {
// //       document.body.style.overflow = previousBodyOverflow
// //       document.removeEventListener('keydown', handleKeyDown)
// //     }
// //   }, [selectedReportRow])

// //   const handleMobileSidebarToggle = () => {
// //     setIsMobileSidebarOpen((current) => !current)
// //   }

// //   const handleMobileSidebarClose = () => {
// //     setIsMobileSidebarOpen(false)
// //   }

// //   const handleDashboardClick = () => {
// //     setIsReportView(false)
// //     setIsDashboardMenuOpen((current) => !current)
// //   }

// //   const handleHostPanelClick = () => {
// //     setIsReportView(false)
// //     setTransactionHistoryState(null)
// //     setSelectedReportRow(null)
// //     setSelectedPanel('host')
// //     setIsDashboardMenuOpen(true)
// //     setIsMobileSidebarOpen(false)
// //     onBackToMembers()
// //   }

// //   const handleUserPanelClick = () => {
// //     setIsReportView(false)
// //     setTransactionHistoryState(null)
// //     setSelectedReportRow(null)
// //     setSelectedPanel('user')
// //     setIsDashboardMenuOpen(true)
// //     setIsMobileSidebarOpen(false)
// //     onBackToMembers()
// //   }

// //   const handleReportClick = () => {
// //     setIsReportView(true)
// //     setTransactionHistoryState(null)
// //     setSelectedReportRow(null)
// //     setSelectedPanel(null)
// //     setIsDashboardMenuOpen(false)
// //     setIsMobileSidebarOpen(false)
// //     onBackToMembers()
// //   }

// //   const handleMessagesClick = () => {
// //     setIsReportView(false)
// //     setTransactionHistoryState(null)
// //     setSelectedReportRow(null)
// //     setIsMobileSidebarOpen(false)
// //     onOpenMessages()
// //   }

// //   const handleLogoutClick = () => {
// //     setIsMobileSidebarOpen(false)
// //     onLogout()
// //   }

// //   const handleOpenTransactionHistory = (member, idx) => {
// //     setTransactionHistoryState({
// //       member,
// //       entries: buildTransactionHistoryEntries(member, idx),
// //     })
// //   }

// //   const handleCloseTransactionHistory = () => {
// //     setTransactionHistoryState(null)
// //   }

// //   const handleOpenReportDetails = (row) => {
// //     setSelectedReportRow(row)
// //     setIsMobileSidebarOpen(false)
// //   }

// //   const handleCloseReportDetails = () => {
// //     setSelectedReportRow(null)
// //   }

// //   const handleDelete = async (member, source = 'host') => {
// //     const memberKey = getMemberKey(member)
// //     if (source === 'user') {
// //       if (!member?.id) {
// //         setUserPanelRows((current) => current.filter((row) => getMemberKey(row) !== memberKey))
// //         setBlocked((current) => {
// //           const next = new Set(current)
// //           next.delete(memberKey)
// //           return next
// //         })
// //         return
// //       }

// //       try {
// //         await userManagementAPI.deleteUser(member.id)
// //         setUserPanelRows((current) => current.filter((row) => getMemberKey(row) !== memberKey))
// //         setBlocked((current) => {
// //           const next = new Set(current)
// //           next.delete(memberKey)
// //           return next
// //         })
// //       } catch (error) {
// //         console.error('Delete app user failed:', error)
// //       }
// //       return
// //     }
// //     if (!member?.id) {
// //       setRows((current) => current.filter((row) => row.email !== member.email))
// //       return
// //     }
// //     try {
// //       await profileAPI.deleteUser(member.id)
// //       setRows((current) => current.filter((row) => row.id !== member.id))
// //     } catch (error) {
// //       console.error('Delete user failed:', error)
// //     }
// //   }

// //   const handleBlock = async (member, source = 'host') => {
// //     const memberKey = getMemberKey(member)
// //     if (source === 'user') {
// //       const isBlocked =
// //         blocked.has(memberKey) || Boolean(member?.blocked) || String(member?.status || '').toLowerCase() === 'blocked'
// //       const nextBlocked = !isBlocked

// //       if (!member?.id) {
// //         setBlocked((current) => {
// //           const next = new Set(current)
// //           if (next.has(memberKey)) {
// //             next.delete(memberKey)
// //           } else {
// //             next.add(memberKey)
// //           }
// //           return next
// //         })
// //         setUserPanelRows((current) =>
// //           current.map((row) =>
// //             getMemberKey(row) === memberKey
// //               ? {
// //                   ...row,
// //                   blocked: nextBlocked,
// //                   status: nextBlocked ? 'Blocked' : 'Active',
// //                   onlineStatus: 'Offline',
// //                 }
// //               : row
// //           )
// //         )
// //         return
// //       }

// //       try {
// //         await userManagementAPI.blockUser(member.id, nextBlocked)
// //         setBlocked((current) => {
// //           const next = new Set(current)
// //           if (nextBlocked) {
// //             next.add(memberKey)
// //           } else {
// //             next.delete(memberKey)
// //           }
// //           return next
// //         })
// //         setUserPanelRows((current) =>
// //           current.map((row) =>
// //             getMemberKey(row) === memberKey
// //               ? {
// //                   ...row,
// //                   blocked: nextBlocked,
// //                   status: nextBlocked ? 'Blocked' : 'Active',
// //                   onlineStatus: 'Offline',
// //                 }
// //               : row
// //           )
// //         )
// //       } catch (error) {
// //         console.error('Block app user failed:', error)
// //       }
// //       return
// //     }
// //     if (!member?.id) return
// //     try {
// //       const isBlocked = Boolean(member?.blocked)
// //       const nextBlocked = !isBlocked
// //       await profileAPI.blockUser(member.id, nextBlocked)
// //       setRows((current) =>
// //         current.map((row) =>
// //           row.id === member.id
// //             ? {
// //                 ...row,
// //                 blocked: nextBlocked,
// //                 status: nextBlocked ? 'Blocked' : 'Active',
// //                 onlineStatus: nextBlocked ? 'Offline' : row.onlineStatus,
// //               }
// //             : row
// //         )
// //       )
// //     } catch (error) {
// //       console.error('Block user failed:', error)
// //     }
// //   }

// //   useEffect(() => {
// //     let isActive = true
// //     const loadMembers = async (fallbackToSeed = false) => {
// //       try {
// //         const data = await profileAPI.getAllUsers()
// //         if (!isActive) return
// //         if (data?.success && Array.isArray(data.users) && data.users.length) {
// //           setRows(mapUsersToMembers(data.users))
// //         } else if (fallbackToSeed) {
// //           setRows(initialMembers)
// //         }
// //       } catch {
// //         if (!isActive || !fallbackToSeed) return
// //         setRows(initialMembers)
// //       }
// //     }

// //     loadMembers(true)

// //     const interval = window.setInterval(() => {
// //       loadMembers(false)
// //     }, DASHBOARD_PRESENCE_REFRESH_MS)

// //     return () => {
// //       isActive = false
// //       window.clearInterval(interval)
// //     }
// //   }, [])

// //   return (
// //     <div className={`dashboard ${isMobileSidebarOpen ? 'dashboard--sidebar-open' : ''}`}>
// //       <button
// //         className="sidebar-backdrop"
// //         type="button"
// //         aria-label="Close dashboard menu"
// //         onClick={handleMobileSidebarClose}
// //         tabIndex={isMobileSidebarOpen ? 0 : -1}
// //       />

// //       <aside className="sidebar" id="dashboard-sidebar">
// //         <div className="sidebar-header">
// //           <div className="brand">
// //             <div className="brand-logo">
// //               <img src="/logo_2.png" alt="HOT Talk logo" />
// //             </div>
// //             <div>
// //               <div className="brand-name">HOT Talk</div>
// //               <div className="brand-sub">Dashboard</div>
// //             </div>
// //           </div>

// //           <button
// //             className="mobile-sidebar-close"
// //             type="button"
// //             onClick={handleMobileSidebarClose}
// //             aria-label="Close dashboard menu"
// //           >
// //             Close
// //           </button>
// //         </div>

// //         <nav className="nav">
// //           <div className="nav-group">
// //             <button
// //               className={`nav-item ${activeNav === 'Dashboard' ? 'nav-item--active' : ''}`}
// //               onClick={handleDashboardClick}
// //               type="button"
// //               aria-expanded={isDashboardMenuVisible}
// //               aria-controls="dashboard-submenu"
// //             >
// //               <span className="nav-bullet" />
// //               Dashboard
// //             </button>

// //             {isDashboardMenuVisible ? (
// //               <div className="nav-submenu" id="dashboard-submenu">
// //                 <button
// //                   className={`nav-subitem ${isHostPanelActive ? 'nav-subitem--active' : ''}`}
// //                   onClick={handleHostPanelClick}
// //                   type="button"
// //                 >
// //                   <span className="nav-subbullet" />
// //                   Host Panel
// //                 </button>
// //                 <button
// //                   className={`nav-subitem ${isUserPanelActive ? 'nav-subitem--active' : ''}`}
// //                   onClick={handleUserPanelClick}
// //                   type="button"
// //                 >
// //                   <span className="nav-subbullet" />
// //                   User Panel
// //                 </button>
// //               </div>
// //             ) : null}
// //           </div>

// //           <button
// //             className={`nav-item ${activeNav === messageNavLabel ? 'nav-item--active' : ''}`}
// //             onClick={handleMessagesClick}
// //             type="button"
// //           >
// //             <span className="nav-bullet" />
// //             {messageNavLabel}
// //           </button>

// //           <button
// //             className={`nav-item ${activeNav === reportNavLabel ? 'nav-item--active' : ''}`}
// //             onClick={handleReportClick}
// //             type="button"
// //           >
// //             <span className="nav-bullet" />
// //             {reportNavLabel}
// //           </button>

// //           <button className="nav-item" onClick={handleLogoutClick} type="button">
// //             <span className="nav-bullet" />
// //             Log out
// //           </button>
// //         </nav>
// //       </aside>

// //       <main className="content">
// //         <header className="topbar">
// //           <div className="topbar-left">
// //             <button
// //               className="mobile-sidebar-toggle"
// //               type="button"
// //               onClick={handleMobileSidebarToggle}
// //               aria-label={isMobileSidebarOpen ? 'Close dashboard menu' : 'Open dashboard menu'}
// //               aria-expanded={isMobileSidebarOpen}
// //               aria-controls="dashboard-sidebar"
// //             >
// //               <span />
// //               <span />
// //               <span />
// //             </button>
// //             <div className="topbar-title">{topbarTitle}</div>
// //           </div>

// //           <div className="topbar-right">
// //             <div className="search">
// //               <svg viewBox="0 0 24 24" aria-hidden="true">
// //                 <circle cx="11" cy="11" r="7" />
// //                 <path d="m20 20-3.5-3.5" />
// //               </svg>
// //               <input type="search" placeholder="Search..." />
// //             </div>
// //             <div className="avatar small">HT</div>
// //             <div className="topbar-user">
// //               <div className="topbar-name">{authUser?.email || 'hottalk@gmail.com'}</div>
// //               <div className="topbar-role">{authUser?.dashboardRole || 'Admin account'}</div>
// //             </div>
// //           </div>
// //         </header>

// //         <section className="panel">
// //           {view === 'storage' ? (
// //             <>
// //               <div className="panel-actions">
// //                 <div className="panel-title">
// //                   <h2>{selectedUser?.name || 'View'}</h2>
// //                 </div>
// //                 <div className="panel-buttons">
// //                   <button className="login-btn" type="button" onClick={handleHostPanelClick}>
// //                     Back to members
// //                   </button>
// //                 </div>
// //               </div>
// //               <StorageComponent user={selectedUser} />
// //             </>
// //           ) : isMessageView ? (
// //             <MessagePanel
// //               source={showAdminColumns ? 'admin' : 'agency'}
// //               title={showAdminColumns ? 'Admin' : 'Agency'}
// //             />
// //           ) : isReportView ? (
// //             <>
// //               <div className="panel-actions">
// //                 <div className="panel-title">
// //                   <h2>View Report</h2>
// //                   <div className="counts">
// //                     <div>
// //                       Total reports: <strong>{reportRows.length}</strong>
// //                     </div>
// //                     <div>
// //                       Demo data: <strong>Enabled</strong>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="table-wrap table-wrap--reports">
// //                 <table className="table--dashboard table--reports">
// //                   <thead>
// //                     <tr>
// //                       <th>User ID</th>
// //                       <th>Name</th>
// //                       <th>Phone No</th>
// //                       <th>Email</th>
// //                       <th>Report</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {reportRows.map((row) => (
// //                       <tr key={row.id}>
// //                         <td>{row.userId}</td>
// //                         <td>{row.name}</td>
// //                         <td>{row.phone}</td>
// //                         <td>{row.email}</td>
// //                         <td className="cell-report-action">
// //                           <button
// //                             className="report-trigger-btn"
// //                             type="button"
// //                             onClick={() => handleOpenReportDetails(row)}
// //                             aria-haspopup="dialog"
// //                             aria-label={`Open report for ${row.name}`}
// //                           >
// //                             Report
// //                           </button>
// //                         </td>
// //                       </tr>
// //                     ))}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             </>
// //           ) : isTransactionHistoryView ? (
// //             <>
// //               <div className="panel-actions">
// //                 <div className="panel-title">
// //                   <h2>Transaction History</h2>
// //                   <div className="counts">
// //                     <div>
// //                       User: <strong>{selectedTransactionMember?.name || 'User'}</strong>
// //                     </div>
// //                     <div>
// //                       Total entries: <strong>{transactionHistoryEntries.length}</strong>
// //                     </div>
// //                   </div>
// //                 </div>
// //                 <div className="panel-buttons">
// //                   <button className="login-btn" type="button" onClick={handleCloseTransactionHistory}>
// //                     Back to members
// //                   </button>
// //                 </div>
// //               </div>

// //               <div className="table-wrap table-wrap--transaction-history">
// //                 <table className="table--dashboard table--transactions-history">
// //                   <thead>
// //                     <tr>
// //                       <th>Date</th>
// //                       <th>Transaction ID</th>
// //                       <th>Amount</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {transactionHistoryEntries.map((entry) => (
// //                       <tr key={entry.transactionId}>
// //                         <td>{entry.date}</td>
// //                         <td>{entry.transactionId}</td>
// //                         <td className="cell-metric">{entry.amount}</td>
// //                       </tr>
// //                     ))}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             </>
// //           ) : isUserPanelActive ? (
// //             <>
// //               <div className="panel-actions">
// //                 <div className="panel-title">
// //                   <h2>User Panel</h2>
// //                   <div className="counts">
// //                     <div>
// //                       Total users: <strong>{totalUserPanelRows}</strong>
// //                     </div>
// //                     <div>
// //                       Demo data: <strong>Enabled</strong>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="table-wrap">
// //                 <table className={`table--dashboard ${showAdminColumns ? 'table--admin' : 'table--agency'}`}>
// //                   <thead>
// //                     <tr>
// //                       <th>User ID</th>
// //                       <th>Photo</th>
// //                       <th>User name</th>
// //                       <th>Phone number</th>
// //                       <th>Email</th>
// //                       {showUserPanelTransactionsColumn ? <th>Transactions</th> : null}
// //                       <th>Action button</th>
// //                       {showUserStatusColumn ? <th>Status</th> : null}
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {userPanelRows.map((member, idx) => {
// //                       const memberKey = getMemberKey(member)
// //                       const isBlocked = blocked.has(memberKey) || String(member.status || '').toLowerCase() === 'blocked'
// //                       const userPanelEmail = showAdminColumns ? member.adminPanelEmail : member.agencyPanelEmail
// //                       const presence = getPresenceState(isBlocked ? 'Offline' : member.onlineStatus ?? member.status)
// //                       return (
// //                         <tr key={memberKey} className={isBlocked ? 'row-blocked' : ''}>
// //                           <td>{member.userId}</td>
// //                           <td>
// //                             <Avatar name={member.name} avatarUrl={member.avatarUrl} />
// //                           </td>
// //                           <td>{member.name}</td>
// //                           <td>{showAdminColumns ? member.visiblePhone : member.phone}</td>
// //                           <td>{userPanelEmail}</td>
// //                           {showUserPanelTransactionsColumn ? (
// //                             <td className="table-icon-cell">
// //                               <TransactionIconButton onClick={() => handleOpenTransactionHistory(member, idx)} />
// //                             </td>
// //                           ) : null}
// //                           <td>
// //                             <ActionIcons
// //                               onDelete={() => handleDelete(member, 'user')}
// //                               onBlock={() => handleBlock(member, 'user')}
// //                               onShow={() => {}}
// //                               isBlocked={isBlocked}
// //                               showViewAction={false}
// //                             />
// //                           </td>
// //                           {showUserStatusColumn ? (
// //                             <td>
// //                               <span className={`status ${presence.className}`}>{presence.label}</span>
// //                             </td>
// //                           ) : null}
// //                         </tr>
// //                       )
// //                     })}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             </>
// //           ) : !shouldShowMembersTable ? (
// //             <div className="panel-empty">
// //               <span className="panel-empty-badge">Dashboard</span>
// //               <h2>Select a panel</h2>
// //               <p>Click Dashboard in the sidebar, then choose Host Panel or User Panel to open the members section.</p>
// //             </div>
// //           ) : (
// //             <>
// //               <div className="panel-actions">
// //                 <div className="panel-title">
// //                   <h2>Members</h2>
// //                   <div className="counts">
// //                     <div>
// //                       Total members: <strong>{totalMembers}</strong>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="table-wrap">
// //                 <table className={`table--dashboard ${showAdminColumns ? 'table--admin' : 'table--agency'}`}>
// //                   <thead>
// //                     <tr>
// //                       <th>User ID</th>
// //                       <th>Photo</th>
// //                       <th>User name</th>
// //                       <th>Phone number</th>
// //                       {showUserPanelEmailColumn ? <th>Email</th> : null}
// //                       {showUserPanelTransactionsColumn ? <th>Transactions</th> : null}
// //                       {showHostTransactionColumns ? <th>Total transaction</th> : null}
// //                       {showHostTransactionColumns ? <th>Number of calls</th> : null}
// //                       <th>Action button</th>
// //                       {showStatusColumn ? <th>Status</th> : null}
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {rows.map((member, idx) => {
// //                       const memberKey = getMemberKey(member)
// //                       const isBlocked = Boolean(member.blocked)
// //                       const presence = getPresenceState(isBlocked ? 'Offline' : member.onlineStatus ?? member.status)
// //                       return (
// //                         <tr key={memberKey} className={isBlocked ? 'row-blocked' : ''}>
// //                           <td>{member.userId || `HT${String(idx + 1).padStart(4, '0')}`}</td>
// //                           <td>
// //                             <Avatar name={member.name} avatarUrl={member.avatarUrl} />
// //                           </td>
// //                           <td>{member.name}</td>
// //                           <td>{showAdminColumns ? member.visiblePhone : member.phone}</td>
// //                           {showHostTransactionColumns ? <td className="cell-metric">{`Rs. ${member.totalTransactions}`}</td> : null}
// //                           {showHostTransactionColumns ? <td className="cell-metric">{member.numberOfCalls}</td> : null}
// //                           <td>
// //                             <ActionIcons
// //                               onDelete={() => handleDelete(member, 'host')}
// //                               onBlock={() => handleBlock(member, 'host')}
// //                               onShow={() => onShowUser(member)}
// //                               isBlocked={isBlocked}
// //                               showViewAction={showViewAction}
// //                             />
// //                           </td>
// //                           {showStatusColumn ? (
// //                             <td>
// //                               <span className={`status ${presence.className}`}>{presence.label}</span>
// //                             </td>
// //                           ) : null}
// //                         </tr>
// //                       )
// //                     })}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             </>
// //           )}
// //         </section>

// //         <ReportDetailsModal row={selectedReportRow} onClose={handleCloseReportDetails} title={reportModalTitle} />
// //       </main>
// //     </div>
// //   )
// // }

// // export default DashboardPage

// //this is video call for
// import { useEffect, useMemo, useState } from "react";
// import "./Dashboard.css";
// import { useSharedBroadcastMessages } from "../sharedBroadcastMessages.js";
// import { useSharedReports } from "../sharedReports.js";
// import { profileAPI, userManagementAPI } from "../utils/api.js";
// import HostVideoCallListener from "../components/HostVideoCallListener.jsx";

// const DASHBOARD_PRESENCE_REFRESH_MS = 10 * 1000;

// const memberSeed = [
//   {
//     name: "George Lindelof",
//     email: "carlsen@armand.no",
//     phone: "+91 9876 XXXX 10",
//     status: "Active",
//   },
//   {
//     name: "Eric Dyer",
//     email: "cristoffer.ajer@lone.no",
//     phone: "+91 9876 XXXX 11",
//     status: "Active",
//   },
//   {
//     name: "Haitam Alassami",
//     email: "haitam@gmail.com",
//     phone: "+91 9876 XXXX 12",
//     status: "Active",
//   },
//   {
//     name: "Michael Campbel",
//     email: "campb@hotmail.com",
//     phone: "+91 9876 XXXX 13",
//     status: "Inactive",
//   },
//   {
//     name: "Ashley Williams",
//     email: "williams.ash@gneil.com",
//     phone: "+91 9876 XXXX 14",
//     status: "Active",
//   },
//   {
//     name: "Vanessa Paradi",
//     email: "paradi_van@google.com",
//     phone: "+91 9876 XXXX 15",
//     status: "Active",
//   },
//   {
//     name: "Lora Palmer",
//     email: "lora.palm@gmail.com",
//     phone: "+91 9876 XXXX 16",
//     status: "Active",
//   },
//   {
//     name: "Christy Newborn",
//     email: "chris@amazon.com",
//     phone: "+91 9876 XXXX 17",
//     status: "Inactive",
//   },
//   {
//     name: "Nick Jackel",
//     email: "jackel12148@google.com",
//     phone: "+91 9876 XXXX 18",
//     status: "Active",
//   },
//   {
//     name: "Tora Laundren",
//     email: "tora.ln@gmail.com",
//     phone: "+91 9876 XXXX 19",
//     status: "Active",
//   },
//   {
//     name: "Malisha Manis",
//     email: "manisha@hotmail.com",
//     phone: "+91 9876 XXXX 20",
//     status: "Active",
//   },
// ];

// const transactionTotals = [0, 0, 0, 0, 0, 0, 0, 0, 0];

// const callCounts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

// const visiblePhoneNumbers = [
//   "+91 98765 43210",
//   "+91 98765 43211",
//   "+91 98765 43212",
//   "+91 98765 43213",
//   "+91 98765 43214",
//   "+91 98765 43215",
//   "+91 98765 43216",
//   "+91 98765 43217",
//   "+91 98765 43218",
//   "+91 98765 43219",
//   "+91 98765 43220",
// ];

// const userPanelDemoSeed = [
//   {
//     id: "user-panel-1",
//     userId: "UP1001",
//     name: "Paula Roy",
//     phone: "+91 90010 12001",
//     status: "Active",
//   },
//   {
//     id: "user-panel-2",
//     userId: "UP1002",
//     name: "Arpit Sen",
//     phone: "+91 90010 12002",
//     status: "Active",
//   },
//   {
//     id: "user-panel-3",
//     userId: "UP1003",
//     name: "Naina Dutta",
//     phone: "+91 90010 12003",
//     status: "Blocked",
//   },
//   {
//     id: "user-panel-4",
//     userId: "UP1004",
//     name: "Rahul Das",
//     phone: "+91 90010 12004",
//     status: "Active",
//   },
//   {
//     id: "user-panel-5",
//     userId: "UP1005",
//     name: "Sonia Paul",
//     phone: "+91 90010 12005",
//     status: "Active",
//   },
//   {
//     id: "user-panel-6",
//     userId: "UP1006",
//     name: "Karan Mitra",
//     phone: "+91 90010 12006",
//     status: "Blocked",
//   },
//   {
//     id: "user-panel-7",
//     userId: "UP1007",
//     name: "Megha Nandi",
//     phone: "+91 90010 12007",
//     status: "Active",
//   },
//   {
//     id: "user-panel-8",
//     userId: "UP1008",
//     name: "Tuhin Pal",
//     phone: "+91 90010 12008",
//     status: "Active",
//   },
//   {
//     id: "user-panel-9",
//     userId: "UP1009",
//     name: "Ishita Bose",
//     phone: "+91 90010 12009",
//     status: "Blocked",
//   },
//   {
//     id: "user-panel-10",
//     userId: "UP1010",
//     name: "Rohit Kar",
//     phone: "+91 90010 12010",
//     status: "Active",
//   },
// ];

// const reportDemoRows = [
//   {
//     id: "report-1",
//     userId: "RP2001",
//     name: "Riya Sharma",
//     phone: "+91 90111 22001",
//     email: "riya.report@gmail.com",
//     report: "Spam profile activity was reported during chat onboarding.",
//   },
//   {
//     id: "report-2",
//     userId: "RP2002",
//     name: "Arpan Ghosh",
//     phone: "+91 90111 22002",
//     email: "arpan.report@gmail.com",
//     report: "User shared repeated abusive messages in the support channel.",
//   },
//   {
//     id: "report-3",
//     userId: "RP2003",
//     name: "Sneha Paul",
//     phone: "+91 90111 22003",
//     email: "sneha.report@gmail.com",
//     report: "A fake payment confirmation screenshot was submitted for review.",
//   },
//   {
//     id: "report-4",
//     userId: "RP2004",
//     name: "Kunal Dey",
//     phone: "+91 90111 22004",
//     email: "kunal.report@gmail.com",
//     report: "Multiple account login attempts triggered a manual safety report.",
//   },
//   {
//     id: "report-5",
//     userId: "RP2005",
//     name: "Puja Das",
//     phone: "+91 90111 22005",
//     email: "puja.report@gmail.com",
//     report: "Profile details mismatch was flagged during account verification.",
//   },
//   {
//     id: "report-6",
//     userId: "RP2006",
//     name: "Milan Kar",
//     phone: "+91 90111 22006",
//     email: "milan.report@gmail.com",
//     report:
//       "Repeated call-spam activity was reported by multiple users in one day.",
//   },
//   {
//     id: "report-7",
//     userId: "RP2007",
//     name: "Ankita Ghosh",
//     phone: "+91 90111 22007",
//     email: "ankita.report@gmail.com",
//     report:
//       "Account photo and identity details did not match during profile review.",
//   },
//   {
//     id: "report-8",
//     userId: "RP2008",
//     name: "Debojit Naha",
//     phone: "+91 90111 22008",
//     email: "debojit.report@gmail.com",
//     report:
//       "User requested an off-platform payment and triggered a safety escalation.",
//   },
//   {
//     id: "report-9",
//     userId: "RP2009",
//     name: "Nusrat Ali",
//     phone: "+91 90111 22009",
//     email: "nusrat.report@gmail.com",
//     report:
//       "Harassment complaint was submitted after repeated unwanted messages.",
//   },
//   {
//     id: "report-10",
//     userId: "RP2010",
//     name: "Sourav Paul",
//     phone: "+91 90111 22010",
//     email: "sourav.report@gmail.com",
//     report:
//       "Wallet transaction screenshots were reported as manipulated by support staff.",
//   },
//   {
//     id: "report-11",
//     userId: "RP2011",
//     name: "Priyanka Dey",
//     phone: "+91 90111 22011",
//     email: "priyanka.report@gmail.com",
//     report:
//       "KYC document upload failed validation and was sent for manual investigation.",
//   },
//   {
//     id: "report-12",
//     userId: "RP2012",
//     name: "Imran Khan",
//     phone: "+91 90111 22012",
//     email: "imran.report@gmail.com",
//     report:
//       "User was flagged for creating duplicate accounts using similar contact details.",
//   },
//   {
//     id: "report-13",
//     userId: "RP2013",
//     name: "Shreya Mitra",
//     phone: "+91 90111 22013",
//     email: "shreya.report@gmail.com",
//     report:
//       "A refund dispute was reported after a failed premium feature activation.",
//   },
//   {
//     id: "report-14",
//     userId: "RP2014",
//     name: "Rakesh Das",
//     phone: "+91 90111 22014",
//     email: "rakesh.report@gmail.com",
//     report:
//       "The moderation queue received several reports for threatening language.",
//   },
//   {
//     id: "report-15",
//     userId: "RP2015",
//     name: "Monika Roy",
//     phone: "+91 90111 22015",
//     email: "monika.report@gmail.com",
//     report:
//       "A suspicious login location alert was escalated as a security report.",
//   },
// ];

// const initialMembers = memberSeed.map((member, idx) => ({
//   ...member,
//   userId: `HT${String(idx + 1).padStart(4, "0")}`,
//   avatarUrl: "",
//   visiblePhone: visiblePhoneNumbers[idx],
//   totalTransactions: transactionTotals[idx],
//   numberOfCalls: callCounts[idx],
//   agencyPanelEmail: buildAgencyUserPanelEmail(idx),
//   adminPanelEmail: buildAdminUserPanelEmail(idx),
// }));

// const buildMaskedPhone = (countryCode, phone) => {
//   const digits = String(phone || "").replace(/\D/g, "");
//   if (!digits) return "";
//   const ccDigits = String(countryCode || "").replace(/\D/g, "");
//   const cc = ccDigits ? `+${ccDigits}` : "";
//   const base = digits.length > 10 ? digits.slice(-10) : digits;
//   const first4 = base.slice(0, 4);
//   const last2 = base.slice(-2);
//   return `${cc} ${first4} XXXX ${last2}`.trim();
// };

// const buildFullPhone = (countryCode, phone) => {
//   if (!phone) return "";
//   const raw = String(phone);
//   if (raw.trim().startsWith("+")) return raw;
//   const ccDigits = String(countryCode || "").replace(/\D/g, "");
//   const cc = ccDigits ? `+${ccDigits} ` : "";
//   return `${cc}${raw}`.trim();
// };

// const resolveDisplayName = (user) => {
//   const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
//   return fullName || user.username || user.email || "User";
// };

// function buildAgencyUserPanelEmail(idx) {
//   return "paularpitXXXX@gmail.com";
// }

// function buildAdminUserPanelEmail() {
//   return "paularpita481@gmail.com";
// }

// function buildTransactionHistoryEntries(member, idx) {
//   const source = String(member?.userId || member?.email || idx + 1);
//   const seed = Array.from(source).reduce(
//     (sum, char) => sum + char.charCodeAt(0),
//     0,
//   );

//   return Array.from({ length: 65 }, (_, entryIdx) => {
//     const date = new Date(2026, 2, 27 - ((seed + entryIdx * 3) % 18));
//     const formattedDate = new Intl.DateTimeFormat("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     }).format(date);
//     const transactionId = `TXN-${String(seed % 10000).padStart(4, "0")}-${String(entryIdx + 1).padStart(2, "0")}`;
//     const amount = 450 + ((seed * (entryIdx + 2)) % 3600);

//     return {
//       date: formattedDate,
//       transactionId,
//       amount: `Rs. ${new Intl.NumberFormat("en-IN").format(amount)}`,
//     };
//   });
// }

// function buildUserPanelRows(showAdminColumns) {
//   return userPanelDemoSeed.map((user, idx) => ({
//     ...user,
//     avatarUrl: "",
//     visiblePhone: user.phone,
//     blocked: String(user.status || "").toLowerCase() === "blocked",
//     onlineStatus: "Offline",
//     agencyPanelEmail: buildAgencyUserPanelEmail(idx),
//     adminPanelEmail: buildAdminUserPanelEmail(idx),
//     totalTransactions: 0,
//     numberOfCalls: 0,
//     email: `userpanel${idx + 1}@demo.local`,
//   }));
// }

// const mapAppUsersToUserPanelRows = (users = []) =>
//   users.map((user, idx) => ({
//     id: user._id,
//     userId: user.userId || `UP${String(idx + 1).padStart(4, "0")}`,
//     name: user.name || resolveDisplayName(user),
//     phone: buildMaskedPhone(user.countryCode, user.phone),
//     visiblePhone:
//       buildFullPhone(user.countryCode, user.phone) ||
//       buildMaskedPhone(user.countryCode, user.phone),
//     avatarUrl: user.avatar || "",
//     blocked: Boolean(user.blocked),
//     onlineStatus: user.blocked
//       ? "Offline"
//       : user.isOnline
//         ? "Online"
//         : "Offline",
//     lastSeenAt: user.lastSeenAt || null,
//     status: user.blocked ? "Blocked" : "Active",
//     totalTransactions: 0,
//     numberOfCalls: 0,
//     email: user.email || `userpanel${idx + 1}@hottalk.in`,
//     agencyPanelEmail: user.email || buildAgencyUserPanelEmail(idx),
//     adminPanelEmail: user.email || buildAdminUserPanelEmail(idx),
//     points: typeof user.points === "number" ? user.points : 0,
//   }));

// const getMemberKey = (member) => member?.id || member?.userId || member?.email;

// const mapUsersToMembers = (users = []) =>
//   users.map((user, idx) => {
//     const totalTransactions =
//       transactionTotals[idx % transactionTotals.length] ?? 0;
//     const numberOfCalls = callCounts[idx % callCounts.length] ?? 0;
//     return {
//       id: user._id,
//       userId: user.username || `HT${String(idx + 1).padStart(4, "0")}`,
//       name: resolveDisplayName(user),
//       email: user.email || `user${idx + 1}@hottalk.in`,
//       phone: buildMaskedPhone(user.countryCode, user.phone),
//       visiblePhone:
//         buildFullPhone(user.countryCode, user.phone) ||
//         buildMaskedPhone(user.countryCode, user.phone),
//       avatarUrl: user.avatar || "",
//       blocked: Boolean(user.blocked),
//       onlineStatus: user.blocked
//         ? "Offline"
//         : user.isOnline
//           ? "Online"
//           : "Offline",
//       lastSeenAt: user.lastSeenAt || null,
//       status: user.blocked ? "Blocked" : "Active",
//       totalTransactions,
//       numberOfCalls,
//       walletBalance:
//         typeof user.walletBalance === "number" ? user.walletBalance : 0,
//       points: typeof user.points === "number" ? user.points : 0,
//       agencyPanelEmail: buildAgencyUserPanelEmail(idx),
//       adminPanelEmail: buildAdminUserPanelEmail(idx),
//     };
//   });

// const initialsFor = (name) =>
//   name
//     .split(" ")
//     .slice(0, 2)
//     .map((part) => part[0] || "")
//     .join("")
//     .toUpperCase();

// const getPresenceState = (status) => {
//   const normalizedStatus = String(status || "")
//     .trim()
//     .toLowerCase();
//   const isOnline =
//     normalizedStatus === "active" ||
//     normalizedStatus === "online" ||
//     normalizedStatus === "true";

//   return {
//     label: isOnline ? "Online" : "Offline",
//     className: isOnline ? "status--online" : "status--offline",
//   };
// };

// function Avatar({ name, avatarUrl }) {
//   const colors = ["#7f6cf3", "#52b4d3", "#f58f7c", "#6abf69", "#d980d4"];
//   const color = colors[name.length % colors.length];
//   if (avatarUrl) {
//     return (
//       <div className="avatar" style={{ backgroundColor: color }}>
//         <img
//           src={avatarUrl}
//           alt={name}
//           style={{
//             width: "100%",
//             height: "100%",
//             borderRadius: "50%",
//             objectFit: "cover",
//           }}
//         />
//       </div>
//     );
//   }
//   return (
//     <div className="avatar" style={{ backgroundColor: color }}>
//       {initialsFor(name)}
//     </div>
//   );
// }

// const ActionIcons = ({
//   onDelete,
//   onBlock,
//   onShow,
//   isBlocked,
//   showViewAction = true,
// }) => (
//   <div className="actions-row" aria-label="Actions">
//     <button
//       className="icon-btn"
//       title={isBlocked ? "Unblock" : "Block"}
//       onClick={onBlock}
//       type="button"
//     >
//       <svg viewBox="0 0 24 24" aria-hidden="true">
//         <circle cx="12" cy="12" r="9" />
//         <path d="m7 7 10 10" />
//       </svg>
//     </button>
//     <button
//       className="icon-btn"
//       title="Delete"
//       onClick={onDelete}
//       type="button"
//     >
//       <svg viewBox="0 0 24 24" aria-hidden="true">
//         <path d="M19 6 5 6" />
//         <path d="M10 11v6" />
//         <path d="M14 11v6" />
//         <path d="m8 6 .8-2h6.4l.8 2" />
//         <path d="M18 6v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V6" />
//       </svg>
//     </button>
//     {showViewAction ? (
//       <button className="icon-btn" title="Show" onClick={onShow} type="button">
//         <svg viewBox="0 0 24 24" aria-hidden="true">
//           <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
//           <circle cx="12" cy="12" r="2.8" />
//         </svg>
//       </button>
//     ) : null}
//   </div>
// );

// const TransactionIconButton = ({ onClick }) => (
//   <button
//     className="icon-btn table-icon-button"
//     title="Transactions"
//     type="button"
//     onClick={onClick}
//   >
//     <svg viewBox="0 0 24 24" aria-hidden="true">
//       <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
//       <circle cx="12" cy="12" r="2.8" />
//     </svg>
//   </button>
// );

// function ReportDetailsModal({ row, onClose, title }) {
//   if (!row) return null;

//   return (
//     <div
//       className="report-modal"
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="report-modal-title"
//       onClick={onClose}
//     >
//       <div
//         className="report-modal-card"
//         onClick={(event) => event.stopPropagation()}
//       >
//         <div className="report-modal-header">
//           <div className="report-modal-title-wrap">
//             <span className="report-modal-badge">{title}</span>
//             <h3 id="report-modal-title">User Report Details</h3>
//           </div>
//           <button
//             className="report-modal-close"
//             type="button"
//             onClick={onClose}
//             aria-label="Close modal"
//           >
//             ✕
//           </button>
//         </div>
//         <div className="report-modal-body">
//           <div className="report-modal-row">
//             <span className="report-modal-label">User ID</span>
//             <span className="report-modal-value">{row.userId}</span>
//           </div>
//           <div className="report-modal-row">
//             <span className="report-modal-label">Name</span>
//             <span className="report-modal-value">{row.name}</span>
//           </div>
//           <div className="report-modal-row">
//             <span className="report-modal-label">Phone</span>
//             <span className="report-modal-value">{row.phone}</span>
//           </div>
//           <div className="report-modal-row">
//             <span className="report-modal-label">Email</span>
//             <span className="report-modal-value">{row.email}</span>
//           </div>
//           <div className="report-modal-row report-modal-row--full">
//             <span className="report-modal-label">Report</span>
//             <span className="report-modal-value">{row.report}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function formatBroadcastTime(isoString) {
//   if (!isoString) return "";
//   try {
//     return new Intl.DateTimeFormat("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     }).format(new Date(isoString));
//   } catch {
//     return "";
//   }
// }

// function MessagePanel({ source, title }) {
//   const { messages: sentMessages, sendMessage } =
//     useSharedBroadcastMessages(source);
//   const [draft, setDraft] = useState("");

//   const handleSubmit = () => {
//     const text = draft.trim();
//     if (!text) return;
//     sendMessage(text);
//     setDraft("");
//   };

//   return (
//     <div className="broadcast-section">
//       <div className="broadcast-composer">
//         <div className="broadcast-section-head">
//           <span className="broadcast-badge">{title}</span>
//           <h2>Broadcast Message</h2>
//           <p>Send a message to all active users on the platform.</p>
//         </div>

//         <div className="broadcast-compose-area">
//           <textarea
//             className="broadcast-input"
//             placeholder={`Write a ${title.toLowerCase()} message here…`}
//             rows={4}
//             value={draft}
//             onChange={(event) => setDraft(event.target.value)}
//             onKeyDown={(event) => {
//               if (event.key === "Enter" && !event.shiftKey) {
//                 event.preventDefault();
//                 handleSubmit();
//               }
//             }}
//           />
//           <button
//             className="broadcast-send-btn"
//             type="button"
//             onClick={handleSubmit}
//           >
//             Send
//           </button>
//         </div>
//       </div>

//       <div className="broadcast-section-head">
//         <span className="broadcast-badge broadcast-badge--soft">
//           Sent History
//         </span>
//         <h2>Recent Messages</h2>
//         <p>Only {title.toLowerCase()} broadcasts are shown on this page.</p>
//       </div>

//       <div className="broadcast-list">
//         {sentMessages.length ? (
//           sentMessages.map((message) => (
//             <article key={message.id} className="broadcast-item">
//               <div className="broadcast-item-top">
//                 <span className="broadcast-item-source">{title}</span>
//                 <time className="broadcast-item-time">
//                   {formatBroadcastTime(message.createdAt)}
//                 </time>
//               </div>
//               <p className="broadcast-item-text">{message.text}</p>
//             </article>
//           ))
//         ) : (
//           <div className="broadcast-empty">
//             No {title.toLowerCase()} broadcast has been sent yet.
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────────────────────────────────────
// // MAIN DashboardPage COMPONENT
// // ─────────────────────────────────────────────────────────────────────────────
// function DashboardPage({
//   StorageComponent,
//   showAdminColumns = false,
//   authUser = null,
//   onShowUser = () => {},
//   onOpenMessages = () => {},
//   onLogout = () => {},
//   onBackToMembers = () => {},
//   view = "dashboard",
//   selectedUser = null,
// }) {
//   const [rows, setRows] = useState([]);
//   const [userPanelRows, setUserPanelRows] = useState(() =>
//     buildUserPanelRows(showAdminColumns),
//   );
//   const [blocked, setBlocked] = useState(new Set());
//   const [isDashboardMenuOpen, setIsDashboardMenuOpen] = useState(false);
//   const [isReportView, setIsReportView] = useState(false);
//   const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
//   const [transactionHistoryState, setTransactionHistoryState] = useState(null);
//   const [selectedReportRow, setSelectedReportRow] = useState(null);
//   const [selectedPanel, setSelectedPanel] = useState(() =>
//     view === "storage" ? "host" : null,
//   );
//   const submittedReportRows = useSharedReports();
//   const reportRows = useMemo(
//     () => [...submittedReportRows, ...reportDemoRows],
//     [submittedReportRows],
//   );
//   const reportNavLabel = "View report";
//   const messageNavLabel = showAdminColumns ? "Admin message" : "Agency message";
//   const totalMembers = rows.length;
//   const isMessageView = view === "messages";
//   const isHostPanelActive =
//     !isReportView &&
//     (view === "storage" || (view === "dashboard" && selectedPanel === "host"));
//   const isUserPanelActive =
//     !isReportView && view === "dashboard" && selectedPanel === "user";
//   const isTransactionHistoryView =
//     showAdminColumns && isUserPanelActive && Boolean(transactionHistoryState);
//   const shouldShowMembersTable = isHostPanelActive || isUserPanelActive;
//   const isDashboardMenuVisible =
//     !isReportView &&
//     (isDashboardMenuOpen || (!isMessageView && selectedPanel !== null));
//   const activeNav = isMessageView
//     ? messageNavLabel
//     : isReportView
//       ? reportNavLabel
//       : "Dashboard";
//   const topbarTitle =
//     view === "storage"
//       ? "View"
//       : isMessageView
//         ? messageNavLabel
//         : isReportView
//           ? reportNavLabel
//           : isTransactionHistoryView
//             ? "Transaction History"
//             : isHostPanelActive
//               ? "Host Panel"
//               : isUserPanelActive
//                 ? "User Panel"
//                 : "Dashboard";
//   const showUserPanelEmailColumn = isUserPanelActive;
//   const showUserPanelTransactionsColumn = showAdminColumns && isUserPanelActive;
//   const showUserStatusColumn = isUserPanelActive;
//   const showHostTransactionColumns = showAdminColumns && isHostPanelActive;
//   const showStatusColumn = isHostPanelActive;
//   const showViewAction = isHostPanelActive;
//   const selectedTransactionMember = transactionHistoryState?.member || null;
//   const transactionHistoryEntries = transactionHistoryState?.entries || [];
//   const totalUserPanelRows = userPanelRows.length;
//   const reportModalTitle = showAdminColumns ? "Admin report" : "Agency report";

//   // ── authUser data for HostVideoCallListener ─────────────────────────────
//   // authUser comes from session storage (role, email, dashboardRole, label).
//   // The host's MongoDB _id is stored as authUser._id if available,
//   // otherwise we use the email as a stable unique identifier fallback.
//   const hostId = authUser?._id || authUser?.id || authUser?.email || "";
//   const hostName = authUser?.label || authUser?.email || "Host";

//   useEffect(() => {
//     if (view === "storage") {
//       setSelectedPanel("host");
//       setIsReportView(false);
//       setTransactionHistoryState(null);
//     }
//     setSelectedReportRow(null);
//     setIsMobileSidebarOpen(false);
//   }, [view]);

//   useEffect(() => {
//     setUserPanelRows(buildUserPanelRows(showAdminColumns));
//   }, [showAdminColumns]);

//   useEffect(() => {
//     let isActive = true;

//     const loadUserPanelRows = async (fallbackToSeed = false) => {
//       try {
//         const data = await userManagementAPI.getAllUsers();
//         if (!isActive) return;

//         if (data?.success && Array.isArray(data.users) && data.users.length) {
//           setUserPanelRows(mapAppUsersToUserPanelRows(data.users));
//         } else if (fallbackToSeed) {
//           setUserPanelRows(buildUserPanelRows(showAdminColumns));
//         }
//       } catch {
//         if (!isActive || !fallbackToSeed) return;
//         setUserPanelRows(buildUserPanelRows(showAdminColumns));
//       }
//     };

//     loadUserPanelRows(true);

//     const interval = window.setInterval(() => {
//       loadUserPanelRows(false);
//     }, DASHBOARD_PRESENCE_REFRESH_MS);

//     return () => {
//       isActive = false;
//       window.clearInterval(interval);
//     };
//   }, [showAdminColumns]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth > 900) {
//         setIsMobileSidebarOpen(false);
//       }
//     };

//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   useEffect(() => {
//     if (!isMobileSidebarOpen) return undefined;

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") {
//         setIsMobileSidebarOpen(false);
//       }
//     };

//     const previousBodyOverflow = document.body.style.overflow;

//     if (window.innerWidth <= 900) {
//       document.body.style.overflow = "hidden";
//     }

//     document.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.body.style.overflow = previousBodyOverflow;
//       document.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [isMobileSidebarOpen]);

//   useEffect(() => {
//     if (!selectedReportRow) return undefined;

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") {
//         setSelectedReportRow(null);
//       }
//     };

//     const previousBodyOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     document.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.body.style.overflow = previousBodyOverflow;
//       document.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [selectedReportRow]);

//   const handleMobileSidebarToggle = () => {
//     setIsMobileSidebarOpen((current) => !current);
//   };

//   const handleMobileSidebarClose = () => {
//     setIsMobileSidebarOpen(false);
//   };

//   const handleDashboardClick = () => {
//     setIsReportView(false);
//     setIsDashboardMenuOpen((current) => !current);
//   };

//   const handleHostPanelClick = () => {
//     setIsReportView(false);
//     setTransactionHistoryState(null);
//     setSelectedReportRow(null);
//     setSelectedPanel("host");
//     setIsDashboardMenuOpen(true);
//     setIsMobileSidebarOpen(false);
//     onBackToMembers();
//   };

//   const handleUserPanelClick = () => {
//     setIsReportView(false);
//     setTransactionHistoryState(null);
//     setSelectedReportRow(null);
//     setSelectedPanel("user");
//     setIsDashboardMenuOpen(true);
//     setIsMobileSidebarOpen(false);
//     onBackToMembers();
//   };

//   const handleReportClick = () => {
//     setIsReportView(true);
//     setTransactionHistoryState(null);
//     setSelectedReportRow(null);
//     setSelectedPanel(null);
//     setIsDashboardMenuOpen(false);
//     setIsMobileSidebarOpen(false);
//     onBackToMembers();
//   };

//   const handleMessagesClick = () => {
//     setIsReportView(false);
//     setTransactionHistoryState(null);
//     setSelectedReportRow(null);
//     setIsMobileSidebarOpen(false);
//     onOpenMessages();
//   };

//   const handleLogoutClick = () => {
//     setIsMobileSidebarOpen(false);
//     onLogout();
//   };

//   const handleOpenTransactionHistory = (member, idx) => {
//     setTransactionHistoryState({
//       member,
//       entries: buildTransactionHistoryEntries(member, idx),
//     });
//   };

//   const handleCloseTransactionHistory = () => {
//     setTransactionHistoryState(null);
//   };

//   const handleOpenReportDetails = (row) => {
//     setSelectedReportRow(row);
//     setIsMobileSidebarOpen(false);
//   };

//   const handleCloseReportDetails = () => {
//     setSelectedReportRow(null);
//   };

//   const handleDelete = async (member, source = "host") => {
//     const memberKey = getMemberKey(member);
//     if (source === "user") {
//       if (!member?.id) {
//         setUserPanelRows((current) =>
//           current.filter((row) => getMemberKey(row) !== memberKey),
//         );
//         setBlocked((current) => {
//           const next = new Set(current);
//           next.delete(memberKey);
//           return next;
//         });
//         return;
//       }

//       try {
//         await userManagementAPI.deleteUser(member.id);
//         setUserPanelRows((current) =>
//           current.filter((row) => getMemberKey(row) !== memberKey),
//         );
//         setBlocked((current) => {
//           const next = new Set(current);
//           next.delete(memberKey);
//           return next;
//         });
//       } catch (error) {
//         console.error("Delete app user failed:", error);
//       }
//       return;
//     }
//     if (!member?.id) {
//       setRows((current) => current.filter((row) => row.email !== member.email));
//       return;
//     }
//     try {
//       await profileAPI.deleteUser(member.id);
//       setRows((current) => current.filter((row) => row.id !== member.id));
//     } catch (error) {
//       console.error("Delete user failed:", error);
//     }
//   };

//   const handleBlock = async (member, source = "host") => {
//     const memberKey = getMemberKey(member);
//     if (source === "user") {
//       const isBlocked =
//         blocked.has(memberKey) ||
//         Boolean(member?.blocked) ||
//         String(member?.status || "").toLowerCase() === "blocked";
//       const nextBlocked = !isBlocked;

//       if (!member?.id) {
//         setBlocked((current) => {
//           const next = new Set(current);
//           if (nextBlocked) next.add(memberKey);
//           else next.delete(memberKey);
//           return next;
//         });
//         setUserPanelRows((current) =>
//           current.map((row) =>
//             getMemberKey(row) === memberKey
//               ? {
//                   ...row,
//                   blocked: nextBlocked,
//                   status: nextBlocked ? "Blocked" : "Active",
//                   onlineStatus: nextBlocked ? "Offline" : row.onlineStatus,
//                 }
//               : row,
//           ),
//         );
//         return;
//       }

//       try {
//         if (nextBlocked) {
//           await userManagementAPI.blockUser(member.id);
//         } else {
//           await userManagementAPI.unblockUser(member.id);
//         }
//         setBlocked((current) => {
//           const next = new Set(current);
//           if (nextBlocked) next.add(memberKey);
//           else next.delete(memberKey);
//           return next;
//         });
//         setUserPanelRows((current) =>
//           current.map((row) =>
//             getMemberKey(row) === memberKey
//               ? {
//                   ...row,
//                   blocked: nextBlocked,
//                   status: nextBlocked ? "Blocked" : "Active",
//                   onlineStatus: nextBlocked ? "Offline" : row.onlineStatus,
//                 }
//               : row,
//           ),
//         );
//       } catch (error) {
//         console.error("Block/unblock app user failed:", error);
//       }
//       return;
//     }

//     const isBlocked = blocked.has(memberKey) || Boolean(member?.blocked);
//     const nextBlocked = !isBlocked;

//     if (!member?.id) {
//       setBlocked((current) => {
//         const next = new Set(current);
//         if (nextBlocked) next.add(memberKey);
//         else next.delete(memberKey);
//         return next;
//       });
//       setRows((current) =>
//         current.map((row) =>
//           getMemberKey(row) === memberKey
//             ? {
//                 ...row,
//                 blocked: nextBlocked,
//                 status: nextBlocked ? "Blocked" : "Active",
//                 onlineStatus: nextBlocked ? "Offline" : row.onlineStatus,
//               }
//             : row,
//         ),
//       );
//       return;
//     }

//     try {
//       if (nextBlocked) {
//         await profileAPI.blockUser(member.id);
//       } else {
//         await profileAPI.unblockUser(member.id);
//       }
//       setBlocked((current) => {
//         const next = new Set(current);
//         if (nextBlocked) next.add(memberKey);
//         else next.delete(memberKey);
//         return next;
//       });
//       setRows((current) =>
//         current.map((row) =>
//           getMemberKey(row) === memberKey
//             ? {
//                 ...row,
//                 blocked: nextBlocked,
//                 status: nextBlocked ? "Blocked" : "Active",
//                 onlineStatus: nextBlocked ? "Offline" : row.onlineStatus,
//               }
//             : row,
//         ),
//       );
//     } catch (error) {
//       console.error("Block/unblock host failed:", error);
//     }
//   };

//   useEffect(() => {
//     let isActive = true;

//     const loadMembers = async () => {
//       try {
//         const data = await profileAPI.getAllUsers();
//         if (!isActive) return;
//         if (data?.success && Array.isArray(data.users)) {
//           setRows(mapUsersToMembers(data.users));
//         }
//       } catch {
//         if (!isActive) return;
//         setRows(initialMembers);
//       }
//     };

//     loadMembers();

//     const interval = window.setInterval(() => {
//       loadMembers();
//     }, DASHBOARD_PRESENCE_REFRESH_MS);

//     return () => {
//       isActive = false;
//       window.clearInterval(interval);
//     };
//   }, []);

//   return (
//     <div
//       className={`shell${isMobileSidebarOpen ? " mobile-sidebar-open" : ""}`}
//     >
//       {/*
//         ── HostVideoCallListener ─────────────────────────────────────────────
//         This component runs in the background and listens for incoming video
//         calls from users via Socket.IO. When a user taps "Talk Now" on the
//         User app, this component will receive the call and show an
//         Accept / Decline popup to the logged-in host.

//         currentHostId  →  the host's unique MongoDB _id (from authUser)
//         currentHostName →  display name shown in call screens
//       */}
//       <HostVideoCallListener
//         currentHostId={hostId}
//         currentHostName={hostName}
//       />

//       {/* ── Mobile overlay ─────────────────────────────────────────────────── */}
//       {isMobileSidebarOpen && (
//         <div
//           className="mobile-sidebar-overlay"
//           aria-hidden="true"
//           onClick={handleMobileSidebarClose}
//         />
//       )}

//       {/* ── Sidebar ────────────────────────────────────────────────────────── */}
//       <aside
//         className={`sidebar${isMobileSidebarOpen ? " sidebar--mobile-open" : ""}`}
//         id="dashboard-sidebar"
//         aria-label="Dashboard navigation"
//       >
//         <div className="brand-wrap">
//           <div className="mobile-sidebar-header">
//             <div className="brand">
//               <div className="brand-mark" />
//               <div className="brand-sub">Dashboard</div>
//             </div>
//           </div>

//           <button
//             className="mobile-sidebar-close"
//             type="button"
//             onClick={handleMobileSidebarClose}
//             aria-label="Close dashboard menu"
//           >
//             Close
//           </button>
//         </div>

//         <nav className="nav">
//           <div className="nav-group">
//             <button
//               className={`nav-item ${activeNav === "Dashboard" ? "nav-item--active" : ""}`}
//               onClick={handleDashboardClick}
//               type="button"
//               aria-expanded={isDashboardMenuVisible}
//               aria-controls="dashboard-submenu"
//             >
//               <span className="nav-bullet" />
//               Dashboard
//             </button>

//             {isDashboardMenuVisible ? (
//               <div className="nav-submenu" id="dashboard-submenu">
//                 <button
//                   className={`nav-subitem ${isHostPanelActive ? "nav-subitem--active" : ""}`}
//                   onClick={handleHostPanelClick}
//                   type="button"
//                 >
//                   <span className="nav-subbullet" />
//                   Host Panel
//                 </button>
//                 <button
//                   className={`nav-subitem ${isUserPanelActive ? "nav-subitem--active" : ""}`}
//                   onClick={handleUserPanelClick}
//                   type="button"
//                 >
//                   <span className="nav-subbullet" />
//                   User Panel
//                 </button>
//               </div>
//             ) : null}
//           </div>

//           <button
//             className={`nav-item ${activeNav === messageNavLabel ? "nav-item--active" : ""}`}
//             onClick={handleMessagesClick}
//             type="button"
//           >
//             <span className="nav-bullet" />
//             {messageNavLabel}
//           </button>

//           <button
//             className={`nav-item ${activeNav === reportNavLabel ? "nav-item--active" : ""}`}
//             onClick={handleReportClick}
//             type="button"
//           >
//             <span className="nav-bullet" />
//             {reportNavLabel}
//           </button>

//           <button
//             className="nav-item"
//             onClick={handleLogoutClick}
//             type="button"
//           >
//             <span className="nav-bullet" />
//             Log out
//           </button>
//         </nav>
//       </aside>

//       {/* ── Main content ───────────────────────────────────────────────────── */}
//       <main className="content">
//         <header className="topbar">
//           <div className="topbar-left">
//             <button
//               className="mobile-sidebar-toggle"
//               type="button"
//               onClick={handleMobileSidebarToggle}
//               aria-label={
//                 isMobileSidebarOpen
//                   ? "Close dashboard menu"
//                   : "Open dashboard menu"
//               }
//               aria-expanded={isMobileSidebarOpen}
//               aria-controls="dashboard-sidebar"
//             >
//               <span />
//               <span />
//               <span />
//             </button>
//             <div className="topbar-title">{topbarTitle}</div>
//           </div>

//           <div className="topbar-right">
//             <div className="search">
//               <svg viewBox="0 0 24 24" aria-hidden="true">
//                 <circle cx="11" cy="11" r="7" />
//                 <path d="m20 20-3.5-3.5" />
//               </svg>
//               <input type="search" placeholder="Search..." />
//             </div>
//             <div className="avatar small">HT</div>
//             <div className="topbar-user">
//               <div className="topbar-name">
//                 {authUser?.email || "hottalk@gmail.com"}
//               </div>
//               <div className="topbar-role">
//                 {authUser?.dashboardRole || "Admin account"}
//               </div>
//             </div>
//           </div>
//         </header>

//         <section className="panel">
//           {view === "storage" ? (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>{selectedUser?.name || "View"}</h2>
//                 </div>
//                 <div className="panel-buttons">
//                   <button
//                     className="login-btn"
//                     type="button"
//                     onClick={handleHostPanelClick}
//                   >
//                     Back to members
//                   </button>
//                 </div>
//               </div>
//               <StorageComponent user={selectedUser} />
//             </>
//           ) : isMessageView ? (
//             <MessagePanel
//               source={showAdminColumns ? "admin" : "agency"}
//               title={showAdminColumns ? "Admin" : "Agency"}
//             />
//           ) : isReportView ? (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>View Report</h2>
//                   <div className="counts">
//                     <div>
//                       Total reports: <strong>{reportRows.length}</strong>
//                     </div>
//                     <div>
//                       Demo data: <strong>Enabled</strong>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="table-wrap table-wrap--reports">
//                 <table className="table--dashboard table--reports">
//                   <thead>
//                     <tr>
//                       <th>User ID</th>
//                       <th>Name</th>
//                       <th>Phone No</th>
//                       <th>Email</th>
//                       <th>Report</th>
//                       <th>Action</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {reportRows.map((row) => (
//                       <tr key={row.id}>
//                         <td>{row.userId}</td>
//                         <td>{row.name}</td>
//                         <td>{row.phone}</td>
//                         <td>{row.email}</td>
//                         <td className="report-cell">{row.report}</td>
//                         <td>
//                           <button
//                             className="icon-btn"
//                             type="button"
//                             title="View details"
//                             onClick={() => handleOpenReportDetails(row)}
//                           >
//                             <svg viewBox="0 0 24 24" aria-hidden="true">
//                               <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
//                               <circle cx="12" cy="12" r="2.8" />
//                             </svg>
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </>
//           ) : isTransactionHistoryView ? (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>
//                     Transaction History
//                     {selectedTransactionMember
//                       ? ` — ${selectedTransactionMember.name}`
//                       : ""}
//                   </h2>
//                   <div className="counts">
//                     <div>
//                       Total entries:{" "}
//                       <strong>{transactionHistoryEntries.length}</strong>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="panel-buttons">
//                   <button
//                     className="login-btn"
//                     type="button"
//                     onClick={handleCloseTransactionHistory}
//                   >
//                     Back to User Panel
//                   </button>
//                 </div>
//               </div>

//               <div className="table-wrap">
//                 <table className="table--dashboard">
//                   <thead>
//                     <tr>
//                       <th>Date</th>
//                       <th>Transaction ID</th>
//                       <th>Amount</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {transactionHistoryEntries.map((entry, idx) => (
//                       <tr key={idx}>
//                         <td>{entry.date}</td>
//                         <td>{entry.transactionId}</td>
//                         <td>{entry.amount}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </>
//           ) : shouldShowMembersTable ? (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>{isHostPanelActive ? "Host Panel" : "User Panel"}</h2>
//                   <div className="counts">
//                     <div>
//                       Total {isHostPanelActive ? "hosts" : "users"}:{" "}
//                       <strong>
//                         {isHostPanelActive ? totalMembers : totalUserPanelRows}
//                       </strong>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="table-wrap">
//                 <table className="table--dashboard">
//                   <thead>
//                     <tr>
//                       <th>{isHostPanelActive ? "Host ID" : "User ID"}</th>
//                       <th>Avatar</th>
//                       <th>Name</th>
//                       <th>Phone No</th>
//                       {showUserPanelEmailColumn ? <th>Email</th> : null}
//                       {showUserPanelTransactionsColumn ? (
//                         <th>Transactions</th>
//                       ) : null}
//                       {showHostTransactionColumns ? (
//                         <th>Total transaction</th>
//                       ) : null}
//                       {showHostTransactionColumns ? (
//                         <th>Number of calls</th>
//                       ) : null}
//                       <th>Action button</th>
//                       {showStatusColumn ? <th>Status</th> : null}
//                       {showUserStatusColumn ? <th>Status</th> : null}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {(isHostPanelActive ? rows : userPanelRows).map(
//                       (member, idx) => {
//                         const memberKey = getMemberKey(member);
//                         const isBlocked = Boolean(member.blocked);
//                         const presence = getPresenceState(
//                           isBlocked
//                             ? "Offline"
//                             : (member.onlineStatus ?? member.status),
//                         );
//                         return (
//                           <tr
//                             key={memberKey}
//                             className={isBlocked ? "row-blocked" : ""}
//                           >
//                             <td>
//                               {member.userId ||
//                                 `HT${String(idx + 1).padStart(4, "0")}`}
//                             </td>
//                             <td>
//                               <Avatar
//                                 name={member.name}
//                                 avatarUrl={member.avatarUrl}
//                               />
//                             </td>
//                             <td>{member.name}</td>
//                             <td>
//                               {showAdminColumns
//                                 ? member.visiblePhone
//                                 : member.phone}
//                             </td>
//                             {showUserPanelEmailColumn ? (
//                               <td>{isHostPanelActive ? null : member.email}</td>
//                             ) : null}
//                             {showUserPanelTransactionsColumn &&
//                             !isHostPanelActive ? (
//                               <td>
//                                 <TransactionIconButton
//                                   onClick={() =>
//                                     handleOpenTransactionHistory(member, idx)
//                                   }
//                                 />
//                               </td>
//                             ) : null}
//                             {showHostTransactionColumns ? (
//                               <td className="cell-metric">{`Rs. ${member.totalTransactions}`}</td>
//                             ) : null}
//                             {showHostTransactionColumns ? (
//                               <td className="cell-metric">
//                                 {member.numberOfCalls}
//                               </td>
//                             ) : null}
//                             <td>
//                               <ActionIcons
//                                 onDelete={() =>
//                                   handleDelete(
//                                     member,
//                                     isHostPanelActive ? "host" : "user",
//                                   )
//                                 }
//                                 onBlock={() =>
//                                   handleBlock(
//                                     member,
//                                     isHostPanelActive ? "host" : "user",
//                                   )
//                                 }
//                                 onShow={() => onShowUser(member)}
//                                 isBlocked={isBlocked}
//                                 showViewAction={
//                                   showViewAction && isHostPanelActive
//                                 }
//                               />
//                             </td>
//                             {showStatusColumn && isHostPanelActive ? (
//                               <td>
//                                 <span
//                                   className={`status ${presence.className}`}
//                                 >
//                                   {presence.label}
//                                 </span>
//                               </td>
//                             ) : null}
//                             {showUserStatusColumn && !isHostPanelActive ? (
//                               <td>
//                                 <span
//                                   className={`status ${presence.className}`}
//                                 >
//                                   {presence.label}
//                                 </span>
//                               </td>
//                             ) : null}
//                           </tr>
//                         );
//                       },
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </>
//           ) : null}
//         </section>

//         <ReportDetailsModal
//           row={selectedReportRow}
//           onClose={handleCloseReportDetails}
//           title={reportModalTitle}
//         />
//       </main>
//     </div>
//   );
// }

// export default DashboardPage;

//v32
// import { useEffect, useMemo, useState } from 'react'
// import './Dashboard.css'
// import { useSharedBroadcastMessages } from '../sharedBroadcastMessages.js'
// import { useSharedReports } from '../sharedReports.js'
// import { profileAPI, userManagementAPI } from '../api.js'

// const DASHBOARD_PRESENCE_REFRESH_MS = 10 * 1000

// const memberSeed = [
//   { name: 'George Lindelof', email: 'carlsen@armand.no', phone: '+91 9876 XXXX 10', status: 'Active' },
//   { name: 'Eric Dyer', email: 'cristoffer.ajer@lone.no', phone: '+91 9876 XXXX 11', status: 'Active' },
//   { name: 'Haitam Alassami', email: 'haitam@gmail.com', phone: '+91 9876 XXXX 12', status: 'Active' },
//   { name: 'Michael Campbel', email: 'campb@hotmail.com', phone: '+91 9876 XXXX 13', status: 'Inactive' },
//   { name: 'Ashley Williams', email: 'williams.ash@gneil.com', phone: '+91 9876 XXXX 14', status: 'Active' },
//   { name: 'Vanessa Paradi', email: 'paradi_van@google.com', phone: '+91 9876 XXXX 15', status: 'Active' },
//   { name: 'Lora Palmer', email: 'lora.palm@gmail.com', phone: '+91 9876 XXXX 16', status: 'Active' },
//   { name: 'Christy Newborn', email: 'chris@amazon.com', phone: '+91 9876 XXXX 17', status: 'Inactive' },
//   { name: 'Nick Jackel', email: 'jackel12148@google.com', phone: '+91 9876 XXXX 18', status: 'Active' },
//   { name: 'Tora Laundren', email: 'tora.ln@gmail.com', phone: '+91 9876 XXXX 19', status: 'Active' },
//   { name: 'Malisha Manis', email: 'manisha@hotmail.com', phone: '+91 9876 XXXX 20', status: 'Active' },
// ]

// const transactionTotals = [
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
// ]

// const callCounts = [
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
//   0,
// ]

// const visiblePhoneNumbers = [
//   '+91 98765 43210',
//   '+91 98765 43211',
//   '+91 98765 43212',
//   '+91 98765 43213',
//   '+91 98765 43214',
//   '+91 98765 43215',
//   '+91 98765 43216',
//   '+91 98765 43217',
//   '+91 98765 43218',
//   '+91 98765 43219',
//   '+91 98765 43220',
// ]

// const userPanelDemoSeed = [
//   { id: 'user-panel-1', userId: 'UP1001', name: 'Paula Roy', phone: '+91 90010 12001', status: 'Active' },
//   { id: 'user-panel-2', userId: 'UP1002', name: 'Arpit Sen', phone: '+91 90010 12002', status: 'Active' },
//   { id: 'user-panel-3', userId: 'UP1003', name: 'Naina Dutta', phone: '+91 90010 12003', status: 'Blocked' },
//   { id: 'user-panel-4', userId: 'UP1004', name: 'Rahul Das', phone: '+91 90010 12004', status: 'Active' },
//   { id: 'user-panel-5', userId: 'UP1005', name: 'Sonia Paul', phone: '+91 90010 12005', status: 'Active' },
//   { id: 'user-panel-6', userId: 'UP1006', name: 'Karan Mitra', phone: '+91 90010 12006', status: 'Blocked' },
//   { id: 'user-panel-7', userId: 'UP1007', name: 'Megha Nandi', phone: '+91 90010 12007', status: 'Active' },
//   { id: 'user-panel-8', userId: 'UP1008', name: 'Tuhin Pal', phone: '+91 90010 12008', status: 'Active' },
//   { id: 'user-panel-9', userId: 'UP1009', name: 'Ishita Bose', phone: '+91 90010 12009', status: 'Blocked' },
//   { id: 'user-panel-10', userId: 'UP1010', name: 'Rohit Kar', phone: '+91 90010 12010', status: 'Active' },
// ]

// const reportDemoRows = [
//   {
//     id: 'report-1',
//     userId: 'RP2001',
//     name: 'Riya Sharma',
//     phone: '+91 90111 22001',
//     email: 'riya.report@gmail.com',
//     report: 'Spam profile activity was reported during chat onboarding.',
//   },
//   {
//     id: 'report-2',
//     userId: 'RP2002',
//     name: 'Arpan Ghosh',
//     phone: '+91 90111 22002',
//     email: 'arpan.report@gmail.com',
//     report: 'User shared repeated abusive messages in the support channel.',
//   },
//   {
//     id: 'report-3',
//     userId: 'RP2003',
//     name: 'Sneha Paul',
//     phone: '+91 90111 22003',
//     email: 'sneha.report@gmail.com',
//     report: 'A fake payment confirmation screenshot was submitted for review.',
//   },
//   {
//     id: 'report-4',
//     userId: 'RP2004',
//     name: 'Kunal Dey',
//     phone: '+91 90111 22004',
//     email: 'kunal.report@gmail.com',
//     report: 'Multiple account login attempts triggered a manual safety report.',
//   },
//   {
//     id: 'report-5',
//     userId: 'RP2005',
//     name: 'Puja Das',
//     phone: '+91 90111 22005',
//     email: 'puja.report@gmail.com',
//     report: 'Profile details mismatch was flagged during account verification.',
//   },
//   {
//     id: 'report-6',
//     userId: 'RP2006',
//     name: 'Milan Kar',
//     phone: '+91 90111 22006',
//     email: 'milan.report@gmail.com',
//     report: 'Repeated call-spam activity was reported by multiple users in one day.',
//   },
//   {
//     id: 'report-7',
//     userId: 'RP2007',
//     name: 'Ankita Ghosh',
//     phone: '+91 90111 22007',
//     email: 'ankita.report@gmail.com',
//     report: 'Account photo and identity details did not match during profile review.',
//   },
//   {
//     id: 'report-8',
//     userId: 'RP2008',
//     name: 'Debojit Naha',
//     phone: '+91 90111 22008',
//     email: 'debojit.report@gmail.com',
//     report: 'User requested an off-platform payment and triggered a safety escalation.',
//   },
//   {
//     id: 'report-9',
//     userId: 'RP2009',
//     name: 'Nusrat Ali',
//     phone: '+91 90111 22009',
//     email: 'nusrat.report@gmail.com',
//     report: 'Harassment complaint was submitted after repeated unwanted messages.',
//   },
//   {
//     id: 'report-10',
//     userId: 'RP2010',
//     name: 'Sourav Paul',
//     phone: '+91 90111 22010',
//     email: 'sourav.report@gmail.com',
//     report: 'Wallet transaction screenshots were reported as manipulated by support staff.',
//   },
//   {
//     id: 'report-11',
//     userId: 'RP2011',
//     name: 'Priyanka Dey',
//     phone: '+91 90111 22011',
//     email: 'priyanka.report@gmail.com',
//     report: 'KYC document upload failed validation and was sent for manual investigation.',
//   },
//   {
//     id: 'report-12',
//     userId: 'RP2012',
//     name: 'Imran Khan',
//     phone: '+91 90111 22012',
//     email: 'imran.report@gmail.com',
//     report: 'User was flagged for creating duplicate accounts using similar contact details.',
//   },
//   {
//     id: 'report-13',
//     userId: 'RP2013',
//     name: 'Shreya Mitra',
//     phone: '+91 90111 22013',
//     email: 'shreya.report@gmail.com',
//     report: 'A refund dispute was reported after a failed premium feature activation.',
//   },
//   {
//     id: 'report-14',
//     userId: 'RP2014',
//     name: 'Rakesh Das',
//     phone: '+91 90111 22014',
//     email: 'rakesh.report@gmail.com',
//     report: 'The moderation queue received several reports for threatening language.',
//   },
//   {
//     id: 'report-15',
//     userId: 'RP2015',
//     name: 'Monika Roy',
//     phone: '+91 90111 22015',
//     email: 'monika.report@gmail.com',
//     report: 'A suspicious login location alert was escalated as a security report.',
//   },
// ]

// const initialMembers = memberSeed.map((member, idx) => ({
//   ...member,
//   userId: `HT${String(idx + 1).padStart(4, '0')}`,
//   avatarUrl: '',
//   visiblePhone: visiblePhoneNumbers[idx],
//   totalTransactions: transactionTotals[idx],
//   numberOfCalls: callCounts[idx],
//   agencyPanelEmail: buildAgencyUserPanelEmail(idx),
//   adminPanelEmail: buildAdminUserPanelEmail(idx),
// }))

// const buildMaskedPhone = (countryCode, phone) => {
//   const digits = String(phone || '').replace(/\D/g, '')
//   if (!digits) return ''
//   const ccDigits = String(countryCode || '').replace(/\D/g, '')
//   const cc = ccDigits ? `+${ccDigits}` : ''
//   const base = digits.length > 10 ? digits.slice(-10) : digits
//   const first4 = base.slice(0, 4)
//   const last2 = base.slice(-2)
//   return `${cc} ${first4} XXXX ${last2}`.trim()
// }

// const buildFullPhone = (countryCode, phone) => {
//   if (!phone) return ''
//   const raw = String(phone)
//   if (raw.trim().startsWith('+')) return raw
//   const ccDigits = String(countryCode || '').replace(/\D/g, '')
//   const cc = ccDigits ? `+${ccDigits} ` : ''
//   return `${cc}${raw}`.trim()
// }

// const resolveDisplayName = (user) => {
//   const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim()
//   return fullName || user.username || user.email || 'User'
// }

// function buildAgencyUserPanelEmail(idx) {
//   return 'paularpitXXXX@gmail.com'
// }

// function buildAdminUserPanelEmail() {
//   return 'paularpita481@gmail.com'
// }

// function buildTransactionHistoryEntries(member, idx) {
//   const source = String(member?.userId || member?.email || idx + 1)
//   const seed = Array.from(source).reduce((sum, char) => sum + char.charCodeAt(0), 0)

//   return Array.from({ length: 65 }, (_, entryIdx) => {
//     const date = new Date(2026, 2, 27 - ((seed + entryIdx * 3) % 18))
//     const formattedDate = new Intl.DateTimeFormat('en-IN', {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//     }).format(date)
//     const transactionId = `TXN-${String(seed % 10000).padStart(4, '0')}-${String(entryIdx + 1).padStart(2, '0')}`
//     const amount = 450 + ((seed * (entryIdx + 2)) % 3600)

//     return {
//       date: formattedDate,
//       transactionId,
//       amount: `Rs. ${new Intl.NumberFormat('en-IN').format(amount)}`,
//     }
//   })
// }

// function buildUserPanelRows(showAdminColumns) {
//   return userPanelDemoSeed.map((user, idx) => ({
//     ...user,
//     avatarUrl: '',
//     visiblePhone: user.phone,
//     blocked: String(user.status || '').toLowerCase() === 'blocked',
//     onlineStatus: 'Offline',
//     agencyPanelEmail: buildAgencyUserPanelEmail(idx),
//     adminPanelEmail: buildAdminUserPanelEmail(idx),
//     totalTransactions: 0,
//     numberOfCalls: 0,
//     email: `userpanel${idx + 1}@demo.local`,
//   }))
// }

// const mapAppUsersToUserPanelRows = (users = []) =>
//   users.map((user, idx) => ({
//     id: user._id,
//     userId: user.userId || `UP${String(idx + 1).padStart(4, '0')}`,
//     name: user.name || resolveDisplayName(user),
//     phone: buildMaskedPhone(user.countryCode, user.phone),
//     visiblePhone:
//       buildFullPhone(user.countryCode, user.phone) ||
//       buildMaskedPhone(user.countryCode, user.phone),
//     avatarUrl: user.avatar || '',
//     blocked: Boolean(user.blocked),
//     onlineStatus: user.blocked ? 'Offline' : user.isOnline ? 'Online' : 'Offline',
//     lastSeenAt: user.lastSeenAt || null,
//     status: user.blocked ? 'Blocked' : 'Active',
//     totalTransactions: 0,
//     numberOfCalls: 0,
//     email: user.email || `userpanel${idx + 1}@hottalk.in`,
//     agencyPanelEmail: user.email || buildAgencyUserPanelEmail(idx),
//     adminPanelEmail: user.email || buildAdminUserPanelEmail(idx),
//     points: typeof user.points === 'number' ? user.points : 0,
//   }))

// const getMemberKey = (member) => member?.id || member?.userId || member?.email

// const mapUsersToMembers = (users = []) =>
//   users.map((user, idx) => {
//       const totalTransactions = transactionTotals[idx % transactionTotals.length] ?? 0
//       const numberOfCalls = callCounts[idx % callCounts.length] ?? 0
//     return {
//       id: user._id,
//       userId: user.username || `HT${String(idx + 1).padStart(4, '0')}`,
//       name: resolveDisplayName(user),
//       email: user.email || `user${idx + 1}@hottalk.in`,
//       phone: buildMaskedPhone(user.countryCode, user.phone),
//       visiblePhone: buildFullPhone(user.countryCode, user.phone) || buildMaskedPhone(user.countryCode, user.phone),
//       avatarUrl: user.avatar || '',
//       blocked: Boolean(user.blocked),
//       onlineStatus: user.blocked ? 'Offline' : user.isOnline ? 'Online' : 'Offline',
//       lastSeenAt: user.lastSeenAt || null,
//       status: user.blocked ? 'Blocked' : 'Active',
//       totalTransactions,
//       numberOfCalls,
//       walletBalance: typeof user.walletBalance === 'number' ? user.walletBalance : 0,
//       points: typeof user.points === 'number' ? user.points : 0,
//       agencyPanelEmail: buildAgencyUserPanelEmail(idx),
//       adminPanelEmail: buildAdminUserPanelEmail(idx),
//     }
//   })

// const initialsFor = (name) =>
//   name
//     .split(' ')
//     .slice(0, 2)
//     .map((part) => part[0] || '')
//     .join('')
//     .toUpperCase()

// const getPresenceState = (status) => {
//   const normalizedStatus = String(status || '').trim().toLowerCase()
//   const isOnline = normalizedStatus === 'active' || normalizedStatus === 'online' || normalizedStatus === 'true'

//   return {
//     label: isOnline ? 'Online' : 'Offline',
//     className: isOnline ? 'status--online' : 'status--offline',
//   }
// }

// function Avatar({ name, avatarUrl }) {
//   const colors = ['#7f6cf3', '#52b4d3', '#f58f7c', '#6abf69', '#d980d4']
//   const color = colors[name.length % colors.length]
//   if (avatarUrl) {
//     return (
//       <div className="avatar" style={{ backgroundColor: color }}>
//         <img
//           src={avatarUrl}
//           alt={name}
//           style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
//         />
//       </div>
//     )
//   }
//   return (
//     <div className="avatar" style={{ backgroundColor: color }}>
//       {initialsFor(name)}
//     </div>
//   )
// }

// const ActionIcons = ({ onDelete, onBlock, onShow, isBlocked, showViewAction = true }) => (
//   <div className="actions-row" aria-label="Actions">
//     <button className="icon-btn" title={isBlocked ? 'Unblock' : 'Block'} onClick={onBlock} type="button">
//       <svg viewBox="0 0 24 24" aria-hidden="true">
//         <circle cx="12" cy="12" r="9" />
//         <path d="m7 7 10 10" />
//       </svg>
//     </button>
//     <button className="icon-btn" title="Delete" onClick={onDelete} type="button">
//       <svg viewBox="0 0 24 24" aria-hidden="true">
//         <path d="M19 6 5 6" />
//         <path d="M10 11v6" />
//         <path d="M14 11v6" />
//         <path d="m8 6 .8-2h6.4l.8 2" />
//         <path d="M18 6v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V6" />
//       </svg>
//     </button>
//     {showViewAction ? (
//       <button className="icon-btn" title="Show" onClick={onShow} type="button">
//         <svg viewBox="0 0 24 24" aria-hidden="true">
//           <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
//           <circle cx="12" cy="12" r="2.8" />
//         </svg>
//       </button>
//     ) : null}
//   </div>
// )

// const TransactionIconButton = ({ onClick }) => (
//   <button className="icon-btn table-icon-button" title="Transactions" type="button" onClick={onClick}>
//     <svg viewBox="0 0 24 24" aria-hidden="true">
//       <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
//       <circle cx="12" cy="12" r="2.8" />
//     </svg>
//   </button>
// )

// function ReportDetailsModal({ row, onClose, title }) {
//   if (!row) return null

//   return (
//     <div
//       className="report-modal"
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="report-modal-title"
//       onClick={onClose}
//     >
//       <div className="report-modal-card" onClick={(event) => event.stopPropagation()}>
//         <div className="report-modal-header">
//           <div className="report-modal-title-wrap">
//             <span className="report-modal-badge">{title}</span>
//             <h3 id="report-modal-title">User Report Details</h3>
//             <p>Showing the selected report for {row.name}.</p>
//           </div>
//           <button className="report-modal-close" type="button" onClick={onClose} aria-label="Close report details">
//             Close
//           </button>
//         </div>

//         <div className="report-modal-meta">
//           <div className="report-modal-meta-item">
//             <span className="report-modal-meta-label">User ID</span>
//             <strong className="report-modal-meta-value">{row.userId}</strong>
//           </div>
//           <div className="report-modal-meta-item">
//             <span className="report-modal-meta-label">Phone No</span>
//             <strong className="report-modal-meta-value">{row.phone}</strong>
//           </div>
//           <div className="report-modal-meta-item">
//             <span className="report-modal-meta-label">Name</span>
//             <strong className="report-modal-meta-value">{row.name}</strong>
//           </div>
//           <div className="report-modal-meta-item">
//             <span className="report-modal-meta-label">Email</span>
//             <strong className="report-modal-meta-value">{row.email}</strong>
//           </div>
//         </div>

//         <div className="report-modal-body">
//           <span className="report-modal-body-label">Report</span>
//           <p>{row.report}</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// const formatBroadcastTime = (value) => {
//   try {
//     return new Intl.DateTimeFormat('en-IN', {
//       dateStyle: 'medium',
//       timeStyle: 'short',
//     }).format(new Date(value))
//   } catch {
//     return 'Just now'
//   }
// }

// function MessagePanel({ source, title }) {
//   const [draft, setDraft] = useState('')
//   const [messages, appendMessage] = useSharedBroadcastMessages()

//   const sentMessages = messages
//     .filter((message) => message.source === source)
//     .slice()
//     .sort((left, right) => right.createdAt - left.createdAt)

//   const handleSend = () => {
//     const trimmed = draft.trim()
//     if (!trimmed) {
//       return
//     }

//     appendMessage({
//       source,
//       text: trimmed,
//     })
//     setDraft('')
//   }

//   return (
//     <div className="broadcast-layout">
//       <section className={`broadcast-compose broadcast-compose--${source}`}>
//         <div className="broadcast-section-head">
//           <span className="broadcast-badge">{title}</span>
//           <h2>{title} Broadcast</h2>
//           <p>Send a one-way message that appears on every user assistant page.</p>
//         </div>

//         <label className="broadcast-label" htmlFor={`${source}-broadcast-message`}>
//           Message
//         </label>
//         <textarea
//           id={`${source}-broadcast-message`}
//           className="broadcast-textarea"
//           placeholder={`Write a ${title.toLowerCase()} update for all users...`}
//           value={draft}
//           onChange={(event) => setDraft(event.target.value)}
//         />

//         <div className="broadcast-actions">
//           <p className="broadcast-note">
//             User replies stay on the user assistant page and do not appear here.
//           </p>
//           <button className="broadcast-send" type="button" onClick={handleSend}>
//             Send To All Users
//           </button>
//         </div>
//       </section>

//       <section className="broadcast-feed">
//         <div className="broadcast-section-head">
//           <span className="broadcast-badge broadcast-badge--soft">Sent History</span>
//           <h2>Recent Messages</h2>
//           <p>Only {title.toLowerCase()} broadcasts are shown on this page.</p>
//         </div>

//         <div className="broadcast-list">
//           {sentMessages.length ? (
//             sentMessages.map((message) => (
//               <article key={message.id} className="broadcast-item">
//                 <div className="broadcast-item-top">
//                   <span className="broadcast-item-source">{title}</span>
//                   <time className="broadcast-item-time">{formatBroadcastTime(message.createdAt)}</time>
//                 </div>
//                 <p className="broadcast-item-text">{message.text}</p>
//               </article>
//             ))
//           ) : (
//             <div className="broadcast-empty">
//               No {title.toLowerCase()} broadcast has been sent yet.
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   )
// }

// function DashboardPage({
//   StorageComponent,
//   showAdminColumns = false,
//   authUser = null,
//   onShowUser = () => {},
//   onOpenMessages = () => {},
//   onLogout = () => {},
//   onBackToMembers = () => {},
//   view = 'dashboard',
//   selectedUser = null,
// }) {
//   const [rows, setRows] = useState([])
//   const [userPanelRows, setUserPanelRows] = useState(() => buildUserPanelRows(showAdminColumns))
//   const [blocked, setBlocked] = useState(new Set())
//   const [isDashboardMenuOpen, setIsDashboardMenuOpen] = useState(false)
//   const [isReportView, setIsReportView] = useState(false)
//   const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
//   const [transactionHistoryState, setTransactionHistoryState] = useState(null)
//   const [selectedReportRow, setSelectedReportRow] = useState(null)
//   const [selectedPanel, setSelectedPanel] = useState(() => (view === 'storage' ? 'host' : null))
//   const submittedReportRows = useSharedReports()
//   const reportRows = useMemo(
//     () => [...submittedReportRows, ...reportDemoRows],
//     [submittedReportRows],
//   )
//   const reportNavLabel = 'View report'
//   const messageNavLabel = showAdminColumns ? 'Admin message' : 'Agency message'
//   const totalMembers = rows.length
//   const isMessageView = view === 'messages'
//   const isHostPanelActive = !isReportView && (view === 'storage' || (view === 'dashboard' && selectedPanel === 'host'))
//   const isUserPanelActive = !isReportView && view === 'dashboard' && selectedPanel === 'user'
//   const isTransactionHistoryView = showAdminColumns && isUserPanelActive && Boolean(transactionHistoryState)
//   const shouldShowMembersTable = isHostPanelActive || isUserPanelActive
//   const isDashboardMenuVisible = !isReportView && (isDashboardMenuOpen || (!isMessageView && selectedPanel !== null))
//   const activeNav = isMessageView ? messageNavLabel : isReportView ? reportNavLabel : 'Dashboard'
//   const topbarTitle = view === 'storage'
//     ? 'View'
//     : isMessageView
//       ? messageNavLabel
//       : isReportView
//         ? reportNavLabel
//         : isTransactionHistoryView
//           ? 'Transaction History'
//           : isHostPanelActive
//             ? 'Host Panel'
//             : isUserPanelActive
//               ? 'User Panel'
//               : 'Dashboard'
//   const showUserPanelEmailColumn = isUserPanelActive
//   const showUserPanelTransactionsColumn = showAdminColumns && isUserPanelActive
//   const showUserStatusColumn = isUserPanelActive
//   const showHostTransactionColumns = showAdminColumns && isHostPanelActive
//   const showStatusColumn = isHostPanelActive
//   const showViewAction = isHostPanelActive
//   const selectedTransactionMember = transactionHistoryState?.member || null
//   const transactionHistoryEntries = transactionHistoryState?.entries || []
//   const totalUserPanelRows = userPanelRows.length
//   const reportModalTitle = showAdminColumns ? 'Admin report' : 'Agency report'

//   useEffect(() => {
//     if (view === 'storage') {
//       setSelectedPanel('host')
//       setIsReportView(false)
//       setTransactionHistoryState(null)
//     }
//     setSelectedReportRow(null)
//     setIsMobileSidebarOpen(false)
//   }, [view])

//   useEffect(() => {
//     setUserPanelRows(buildUserPanelRows(showAdminColumns))
//   }, [showAdminColumns])

//   useEffect(() => {
//     let isActive = true

//     const loadUserPanelRows = async (fallbackToSeed = false) => {
//       try {
//         const data = await userManagementAPI.getAllUsers()
//         if (!isActive) return

//         if (data?.success && Array.isArray(data.users) && data.users.length) {
//           setUserPanelRows(mapAppUsersToUserPanelRows(data.users))
//         } else if (fallbackToSeed) {
//           setUserPanelRows(buildUserPanelRows(showAdminColumns))
//         }
//       } catch {
//         if (!isActive || !fallbackToSeed) return
//         setUserPanelRows(buildUserPanelRows(showAdminColumns))
//       }
//     }

//     loadUserPanelRows(true)

//     const interval = window.setInterval(() => {
//       loadUserPanelRows(false)
//     }, DASHBOARD_PRESENCE_REFRESH_MS)

//     return () => {
//       isActive = false
//       window.clearInterval(interval)
//     }
//   }, [showAdminColumns])

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth > 900) {
//         setIsMobileSidebarOpen(false)
//       }
//     }

//     window.addEventListener('resize', handleResize)
//     return () => {
//       window.removeEventListener('resize', handleResize)
//     }
//   }, [])

//   useEffect(() => {
//     if (!isMobileSidebarOpen) return undefined

//     const handleKeyDown = (event) => {
//       if (event.key === 'Escape') {
//         setIsMobileSidebarOpen(false)
//       }
//     }

//     const previousBodyOverflow = document.body.style.overflow

//     if (window.innerWidth <= 900) {
//       document.body.style.overflow = 'hidden'
//     }

//     document.addEventListener('keydown', handleKeyDown)

//     return () => {
//       document.body.style.overflow = previousBodyOverflow
//       document.removeEventListener('keydown', handleKeyDown)
//     }
//   }, [isMobileSidebarOpen])

//   useEffect(() => {
//     if (!selectedReportRow) return undefined

//     const handleKeyDown = (event) => {
//       if (event.key === 'Escape') {
//         setSelectedReportRow(null)
//       }
//     }

//     const previousBodyOverflow = document.body.style.overflow
//     document.body.style.overflow = 'hidden'
//     document.addEventListener('keydown', handleKeyDown)

//     return () => {
//       document.body.style.overflow = previousBodyOverflow
//       document.removeEventListener('keydown', handleKeyDown)
//     }
//   }, [selectedReportRow])

//   const handleMobileSidebarToggle = () => {
//     setIsMobileSidebarOpen((current) => !current)
//   }

//   const handleMobileSidebarClose = () => {
//     setIsMobileSidebarOpen(false)
//   }

//   const handleDashboardClick = () => {
//     setIsReportView(false)
//     setIsDashboardMenuOpen((current) => !current)
//   }

//   const handleHostPanelClick = () => {
//     setIsReportView(false)
//     setTransactionHistoryState(null)
//     setSelectedReportRow(null)
//     setSelectedPanel('host')
//     setIsDashboardMenuOpen(true)
//     setIsMobileSidebarOpen(false)
//     onBackToMembers()
//   }

//   const handleUserPanelClick = () => {
//     setIsReportView(false)
//     setTransactionHistoryState(null)
//     setSelectedReportRow(null)
//     setSelectedPanel('user')
//     setIsDashboardMenuOpen(true)
//     setIsMobileSidebarOpen(false)
//     onBackToMembers()
//   }

//   const handleReportClick = () => {
//     setIsReportView(true)
//     setTransactionHistoryState(null)
//     setSelectedReportRow(null)
//     setSelectedPanel(null)
//     setIsDashboardMenuOpen(false)
//     setIsMobileSidebarOpen(false)
//     onBackToMembers()
//   }

//   const handleMessagesClick = () => {
//     setIsReportView(false)
//     setTransactionHistoryState(null)
//     setSelectedReportRow(null)
//     setIsMobileSidebarOpen(false)
//     onOpenMessages()
//   }

//   const handleLogoutClick = () => {
//     setIsMobileSidebarOpen(false)
//     onLogout()
//   }

//   const handleOpenTransactionHistory = (member, idx) => {
//     setTransactionHistoryState({
//       member,
//       entries: buildTransactionHistoryEntries(member, idx),
//     })
//   }

//   const handleCloseTransactionHistory = () => {
//     setTransactionHistoryState(null)
//   }

//   const handleOpenReportDetails = (row) => {
//     setSelectedReportRow(row)
//     setIsMobileSidebarOpen(false)
//   }

//   const handleCloseReportDetails = () => {
//     setSelectedReportRow(null)
//   }

//   const handleDelete = async (member, source = 'host') => {
//     const memberKey = getMemberKey(member)
//     if (source === 'user') {
//       if (!member?.id) {
//         setUserPanelRows((current) => current.filter((row) => getMemberKey(row) !== memberKey))
//         setBlocked((current) => {
//           const next = new Set(current)
//           next.delete(memberKey)
//           return next
//         })
//         return
//       }

//       try {
//         await userManagementAPI.deleteUser(member.id)
//         setUserPanelRows((current) => current.filter((row) => getMemberKey(row) !== memberKey))
//         setBlocked((current) => {
//           const next = new Set(current)
//           next.delete(memberKey)
//           return next
//         })
//       } catch (error) {
//         console.error('Delete app user failed:', error)
//       }
//       return
//     }
//     if (!member?.id) {
//       setRows((current) => current.filter((row) => row.email !== member.email))
//       return
//     }
//     try {
//       await profileAPI.deleteUser(member.id)
//       setRows((current) => current.filter((row) => row.id !== member.id))
//     } catch (error) {
//       console.error('Delete user failed:', error)
//     }
//   }

//   const handleBlock = async (member, source = 'host') => {
//     const memberKey = getMemberKey(member)
//     if (source === 'user') {
//       const isBlocked =
//         blocked.has(memberKey) || Boolean(member?.blocked) || String(member?.status || '').toLowerCase() === 'blocked'
//       const nextBlocked = !isBlocked

//       if (!member?.id) {
//         setBlocked((current) => {
//           const next = new Set(current)
//           if (next.has(memberKey)) {
//             next.delete(memberKey)
//           } else {
//             next.add(memberKey)
//           }
//           return next
//         })
//         setUserPanelRows((current) =>
//           current.map((row) =>
//             getMemberKey(row) === memberKey
//               ? {
//                   ...row,
//                   blocked: nextBlocked,
//                   status: nextBlocked ? 'Blocked' : 'Active',
//                   onlineStatus: 'Offline',
//                 }
//               : row
//           )
//         )
//         return
//       }

//       try {
//         await userManagementAPI.blockUser(member.id, nextBlocked)
//         setBlocked((current) => {
//           const next = new Set(current)
//           if (nextBlocked) {
//             next.add(memberKey)
//           } else {
//             next.delete(memberKey)
//           }
//           return next
//         })
//         setUserPanelRows((current) =>
//           current.map((row) =>
//             getMemberKey(row) === memberKey
//               ? {
//                   ...row,
//                   blocked: nextBlocked,
//                   status: nextBlocked ? 'Blocked' : 'Active',
//                   onlineStatus: 'Offline',
//                 }
//               : row
//           )
//         )
//       } catch (error) {
//         console.error('Block app user failed:', error)
//       }
//       return
//     }
//     if (!member?.id) return
//     try {
//       const isBlocked = Boolean(member?.blocked)
//       const nextBlocked = !isBlocked
//       await profileAPI.blockUser(member.id, nextBlocked)
//       setRows((current) =>
//         current.map((row) =>
//           row.id === member.id
//             ? {
//                 ...row,
//                 blocked: nextBlocked,
//                 status: nextBlocked ? 'Blocked' : 'Active',
//                 onlineStatus: nextBlocked ? 'Offline' : row.onlineStatus,
//               }
//             : row
//         )
//       )
//     } catch (error) {
//       console.error('Block user failed:', error)
//     }
//   }

//   useEffect(() => {
//     let isActive = true
//     const loadMembers = async (fallbackToSeed = false) => {
//       try {
//         const data = await profileAPI.getAllUsers()
//         if (!isActive) return
//         if (data?.success && Array.isArray(data.users) && data.users.length) {
//           setRows(mapUsersToMembers(data.users))
//         } else if (fallbackToSeed) {
//           setRows(initialMembers)
//         }
//       } catch {
//         if (!isActive || !fallbackToSeed) return
//         setRows(initialMembers)
//       }
//     }

//     loadMembers(true)

//     const interval = window.setInterval(() => {
//       loadMembers(false)
//     }, DASHBOARD_PRESENCE_REFRESH_MS)

//     return () => {
//       isActive = false
//       window.clearInterval(interval)
//     }
//   }, [])

//   return (
//     <div className={`dashboard ${isMobileSidebarOpen ? 'dashboard--sidebar-open' : ''}`}>
//       <button
//         className="sidebar-backdrop"
//         type="button"
//         aria-label="Close dashboard menu"
//         onClick={handleMobileSidebarClose}
//         tabIndex={isMobileSidebarOpen ? 0 : -1}
//       />

//       <aside className="sidebar" id="dashboard-sidebar">
//         <div className="sidebar-header">
//           <div className="brand">
//             <div className="brand-logo">
//               <img src="/logo_2.png" alt="HOT Talk logo" />
//             </div>
//             <div>
//               <div className="brand-name">HOT Talk</div>
//               <div className="brand-sub">Dashboard</div>
//             </div>
//           </div>

//           <button
//             className="mobile-sidebar-close"
//             type="button"
//             onClick={handleMobileSidebarClose}
//             aria-label="Close dashboard menu"
//           >
//             Close
//           </button>
//         </div>

//         <nav className="nav">
//           <div className="nav-group">
//             <button
//               className={`nav-item ${activeNav === 'Dashboard' ? 'nav-item--active' : ''}`}
//               onClick={handleDashboardClick}
//               type="button"
//               aria-expanded={isDashboardMenuVisible}
//               aria-controls="dashboard-submenu"
//             >
//               <span className="nav-bullet" />
//               Dashboard
//             </button>

//             {isDashboardMenuVisible ? (
//               <div className="nav-submenu" id="dashboard-submenu">
//                 <button
//                   className={`nav-subitem ${isHostPanelActive ? 'nav-subitem--active' : ''}`}
//                   onClick={handleHostPanelClick}
//                   type="button"
//                 >
//                   <span className="nav-subbullet" />
//                   Host Panel
//                 </button>
//                 <button
//                   className={`nav-subitem ${isUserPanelActive ? 'nav-subitem--active' : ''}`}
//                   onClick={handleUserPanelClick}
//                   type="button"
//                 >
//                   <span className="nav-subbullet" />
//                   User Panel
//                 </button>
//               </div>
//             ) : null}
//           </div>

//           <button
//             className={`nav-item ${activeNav === messageNavLabel ? 'nav-item--active' : ''}`}
//             onClick={handleMessagesClick}
//             type="button"
//           >
//             <span className="nav-bullet" />
//             {messageNavLabel}
//           </button>

//           <button
//             className={`nav-item ${activeNav === reportNavLabel ? 'nav-item--active' : ''}`}
//             onClick={handleReportClick}
//             type="button"
//           >
//             <span className="nav-bullet" />
//             {reportNavLabel}
//           </button>

//           <button className="nav-item" onClick={handleLogoutClick} type="button">
//             <span className="nav-bullet" />
//             Log out
//           </button>
//         </nav>
//       </aside>

//       <main className="content">
//         <header className="topbar">
//           <div className="topbar-left">
//             <button
//               className="mobile-sidebar-toggle"
//               type="button"
//               onClick={handleMobileSidebarToggle}
//               aria-label={isMobileSidebarOpen ? 'Close dashboard menu' : 'Open dashboard menu'}
//               aria-expanded={isMobileSidebarOpen}
//               aria-controls="dashboard-sidebar"
//             >
//               <span />
//               <span />
//               <span />
//             </button>
//             <div className="topbar-title">{topbarTitle}</div>
//           </div>

//           <div className="topbar-right">
//             <div className="search">
//               <svg viewBox="0 0 24 24" aria-hidden="true">
//                 <circle cx="11" cy="11" r="7" />
//                 <path d="m20 20-3.5-3.5" />
//               </svg>
//               <input type="search" placeholder="Search..." />
//             </div>
//             <div className="avatar small">HT</div>
//             <div className="topbar-user">
//               <div className="topbar-name">{authUser?.email || 'hottalk@gmail.com'}</div>
//               <div className="topbar-role">{authUser?.dashboardRole || 'Admin account'}</div>
//             </div>
//           </div>
//         </header>

//         <section className="panel">
//           {view === 'storage' ? (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>{selectedUser?.name || 'View'}</h2>
//                 </div>
//                 <div className="panel-buttons">
//                   <button className="login-btn" type="button" onClick={handleHostPanelClick}>
//                     Back to members
//                   </button>
//                 </div>
//               </div>
//               <StorageComponent user={selectedUser} />
//             </>
//           ) : isMessageView ? (
//             <MessagePanel
//               source={showAdminColumns ? 'admin' : 'agency'}
//               title={showAdminColumns ? 'Admin' : 'Agency'}
//             />
//           ) : isReportView ? (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>View Report</h2>
//                   <div className="counts">
//                     <div>
//                       Total reports: <strong>{reportRows.length}</strong>
//                     </div>
//                     <div>
//                       Demo data: <strong>Enabled</strong>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="table-wrap table-wrap--reports">
//                 <table className="table--dashboard table--reports">
//                   <thead>
//                     <tr>
//                       <th>User ID</th>
//                       <th>Name</th>
//                       <th>Phone No</th>
//                       <th>Email</th>
//                       <th>Report</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {reportRows.map((row) => (
//                       <tr key={row.id}>
//                         <td>{row.userId}</td>
//                         <td>{row.name}</td>
//                         <td>{row.phone}</td>
//                         <td>{row.email}</td>
//                         <td className="cell-report-action">
//                           <button
//                             className="report-trigger-btn"
//                             type="button"
//                             onClick={() => handleOpenReportDetails(row)}
//                             aria-haspopup="dialog"
//                             aria-label={`Open report for ${row.name}`}
//                           >
//                             Report
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </>
//           ) : isTransactionHistoryView ? (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>Transaction History</h2>
//                   <div className="counts">
//                     <div>
//                       User: <strong>{selectedTransactionMember?.name || 'User'}</strong>
//                     </div>
//                     <div>
//                       Total entries: <strong>{transactionHistoryEntries.length}</strong>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="panel-buttons">
//                   <button className="login-btn" type="button" onClick={handleCloseTransactionHistory}>
//                     Back to members
//                   </button>
//                 </div>
//               </div>

//               <div className="table-wrap table-wrap--transaction-history">
//                 <table className="table--dashboard table--transactions-history">
//                   <thead>
//                     <tr>
//                       <th>Date</th>
//                       <th>Transaction ID</th>
//                       <th>Amount</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {transactionHistoryEntries.map((entry) => (
//                       <tr key={entry.transactionId}>
//                         <td>{entry.date}</td>
//                         <td>{entry.transactionId}</td>
//                         <td className="cell-metric">{entry.amount}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </>
//           ) : isUserPanelActive ? (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>User Panel</h2>
//                   <div className="counts">
//                     <div>
//                       Total users: <strong>{totalUserPanelRows}</strong>
//                     </div>
//                     <div>
//                       Demo data: <strong>Enabled</strong>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="table-wrap">
//                 <table className={`table--dashboard ${showAdminColumns ? 'table--admin' : 'table--agency'}`}>
//                   <thead>
//                     <tr>
//                       <th>User ID</th>
//                       <th>Photo</th>
//                       <th>User name</th>
//                       <th>Phone number</th>
//                       <th>Email</th>
//                       {showUserPanelTransactionsColumn ? <th>Transactions</th> : null}
//                       <th>Action button</th>
//                       {showUserStatusColumn ? <th>Status</th> : null}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {userPanelRows.map((member, idx) => {
//                       const memberKey = getMemberKey(member)
//                       const isBlocked = blocked.has(memberKey) || String(member.status || '').toLowerCase() === 'blocked'
//                       const userPanelEmail = showAdminColumns ? member.adminPanelEmail : member.agencyPanelEmail
//                       const presence = getPresenceState(isBlocked ? 'Offline' : member.onlineStatus ?? member.status)
//                       return (
//                         <tr key={memberKey} className={isBlocked ? 'row-blocked' : ''}>
//                           <td>{member.userId}</td>
//                           <td>
//                             <Avatar name={member.name} avatarUrl={member.avatarUrl} />
//                           </td>
//                           <td>{member.name}</td>
//                           <td>{showAdminColumns ? member.visiblePhone : member.phone}</td>
//                           <td>{userPanelEmail}</td>
//                           {showUserPanelTransactionsColumn ? (
//                             <td className="table-icon-cell">
//                               <TransactionIconButton onClick={() => handleOpenTransactionHistory(member, idx)} />
//                             </td>
//                           ) : null}
//                           <td>
//                             <ActionIcons
//                               onDelete={() => handleDelete(member, 'user')}
//                               onBlock={() => handleBlock(member, 'user')}
//                               onShow={() => {}}
//                               isBlocked={isBlocked}
//                               showViewAction={false}
//                             />
//                           </td>
//                           {showUserStatusColumn ? (
//                             <td>
//                               <span className={`status ${presence.className}`}>{presence.label}</span>
//                             </td>
//                           ) : null}
//                         </tr>
//                       )
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             </>
//           ) : !shouldShowMembersTable ? (
//             <div className="panel-empty">
//               <span className="panel-empty-badge">Dashboard</span>
//               <h2>Select a panel</h2>
//               <p>Click Dashboard in the sidebar, then choose Host Panel or User Panel to open the members section.</p>
//             </div>
//           ) : (
//             <>
//               <div className="panel-actions">
//                 <div className="panel-title">
//                   <h2>Members</h2>
//                   <div className="counts">
//                     <div>
//                       Total members: <strong>{totalMembers}</strong>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="table-wrap">
//                 <table className={`table--dashboard ${showAdminColumns ? 'table--admin' : 'table--agency'}`}>
//                   <thead>
//                     <tr>
//                       <th>User ID</th>
//                       <th>Photo</th>
//                       <th>User name</th>
//                       <th>Phone number</th>
//                       {showUserPanelEmailColumn ? <th>Email</th> : null}
//                       {showUserPanelTransactionsColumn ? <th>Transactions</th> : null}
//                       {showHostTransactionColumns ? <th>Total transaction</th> : null}
//                       {showHostTransactionColumns ? <th>Number of calls</th> : null}
//                       <th>Action button</th>
//                       {showStatusColumn ? <th>Status</th> : null}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {rows.map((member, idx) => {
//                       const memberKey = getMemberKey(member)
//                       const isBlocked = Boolean(member.blocked)
//                       const presence = getPresenceState(isBlocked ? 'Offline' : member.onlineStatus ?? member.status)
//                       return (
//                         <tr key={memberKey} className={isBlocked ? 'row-blocked' : ''}>
//                           <td>{member.userId || `HT${String(idx + 1).padStart(4, '0')}`}</td>
//                           <td>
//                             <Avatar name={member.name} avatarUrl={member.avatarUrl} />
//                           </td>
//                           <td>{member.name}</td>
//                           <td>{showAdminColumns ? member.visiblePhone : member.phone}</td>
//                           {showHostTransactionColumns ? <td className="cell-metric">{`Rs. ${member.totalTransactions}`}</td> : null}
//                           {showHostTransactionColumns ? <td className="cell-metric">{member.numberOfCalls}</td> : null}
//                           <td>
//                             <ActionIcons
//                               onDelete={() => handleDelete(member, 'host')}
//                               onBlock={() => handleBlock(member, 'host')}
//                               onShow={() => onShowUser(member)}
//                               isBlocked={isBlocked}
//                               showViewAction={showViewAction}
//                             />
//                           </td>
//                           {showStatusColumn ? (
//                             <td>
//                               <span className={`status ${presence.className}`}>{presence.label}</span>
//                             </td>
//                           ) : null}
//                         </tr>
//                       )
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             </>
//           )}
//         </section>

//         <ReportDetailsModal row={selectedReportRow} onClose={handleCloseReportDetails} title={reportModalTitle} />
//       </main>
//     </div>
//   )
// }

// export default DashboardPage

//this is video call for
import { useEffect, useMemo, useState } from "react";
import "./Dashboard.css";
import { useSharedBroadcastMessages } from "../sharedBroadcastMessages.js";
import { useSharedReports } from "../sharedReports.js";
import { profileAPI, userManagementAPI } from "../utils/api.js";
import HostVideoCallListener from "../components/HostVideoCallListener.jsx";

const DASHBOARD_PRESENCE_REFRESH_MS = 10 * 1000;

const memberSeed = [
  {
    name: "George Lindelof",
    email: "carlsen@armand.no",
    phone: "+91 9876 XXXX 10",
    status: "Active",
  },
  {
    name: "Eric Dyer",
    email: "cristoffer.ajer@lone.no",
    phone: "+91 9876 XXXX 11",
    status: "Active",
  },
  {
    name: "Haitam Alassami",
    email: "haitam@gmail.com",
    phone: "+91 9876 XXXX 12",
    status: "Active",
  },
  {
    name: "Michael Campbel",
    email: "campb@hotmail.com",
    phone: "+91 9876 XXXX 13",
    status: "Inactive",
  },
  {
    name: "Ashley Williams",
    email: "williams.ash@gneil.com",
    phone: "+91 9876 XXXX 14",
    status: "Active",
  },
  {
    name: "Vanessa Paradi",
    email: "paradi_van@google.com",
    phone: "+91 9876 XXXX 15",
    status: "Active",
  },
  {
    name: "Lora Palmer",
    email: "lora.palm@gmail.com",
    phone: "+91 9876 XXXX 16",
    status: "Active",
  },
  {
    name: "Christy Newborn",
    email: "chris@amazon.com",
    phone: "+91 9876 XXXX 17",
    status: "Inactive",
  },
  {
    name: "Nick Jackel",
    email: "jackel12148@google.com",
    phone: "+91 9876 XXXX 18",
    status: "Active",
  },
  {
    name: "Tora Laundren",
    email: "tora.ln@gmail.com",
    phone: "+91 9876 XXXX 19",
    status: "Active",
  },
  {
    name: "Malisha Manis",
    email: "manisha@hotmail.com",
    phone: "+91 9876 XXXX 20",
    status: "Active",
  },
];

const transactionTotals = [0, 0, 0, 0, 0, 0, 0, 0, 0];

const callCounts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

const visiblePhoneNumbers = [
  "+91 98765 43210",
  "+91 98765 43211",
  "+91 98765 43212",
  "+91 98765 43213",
  "+91 98765 43214",
  "+91 98765 43215",
  "+91 98765 43216",
  "+91 98765 43217",
  "+91 98765 43218",
  "+91 98765 43219",
  "+91 98765 43220",
];

const userPanelDemoSeed = [
  {
    id: "user-panel-1",
    userId: "UP1001",
    name: "Paula Roy",
    phone: "+91 90010 12001",
    status: "Active",
  },
  {
    id: "user-panel-2",
    userId: "UP1002",
    name: "Arpit Sen",
    phone: "+91 90010 12002",
    status: "Active",
  },
  {
    id: "user-panel-3",
    userId: "UP1003",
    name: "Naina Dutta",
    phone: "+91 90010 12003",
    status: "Blocked",
  },
  {
    id: "user-panel-4",
    userId: "UP1004",
    name: "Rahul Das",
    phone: "+91 90010 12004",
    status: "Active",
  },
  {
    id: "user-panel-5",
    userId: "UP1005",
    name: "Sonia Paul",
    phone: "+91 90010 12005",
    status: "Active",
  },
  {
    id: "user-panel-6",
    userId: "UP1006",
    name: "Karan Mitra",
    phone: "+91 90010 12006",
    status: "Blocked",
  },
  {
    id: "user-panel-7",
    userId: "UP1007",
    name: "Megha Nandi",
    phone: "+91 90010 12007",
    status: "Active",
  },
  {
    id: "user-panel-8",
    userId: "UP1008",
    name: "Tuhin Pal",
    phone: "+91 90010 12008",
    status: "Active",
  },
  {
    id: "user-panel-9",
    userId: "UP1009",
    name: "Ishita Bose",
    phone: "+91 90010 12009",
    status: "Blocked",
  },
  {
    id: "user-panel-10",
    userId: "UP1010",
    name: "Rohit Kar",
    phone: "+91 90010 12010",
    status: "Active",
  },
];

const reportDemoRows = [
  {
    id: "report-1",
    userId: "RP2001",
    name: "Riya Sharma",
    phone: "+91 90111 22001",
    email: "riya.report@gmail.com",
    report: "Spam profile activity was reported during chat onboarding.",
  },
  {
    id: "report-2",
    userId: "RP2002",
    name: "Arpan Ghosh",
    phone: "+91 90111 22002",
    email: "arpan.report@gmail.com",
    report: "User shared repeated abusive messages in the support channel.",
  },
  {
    id: "report-3",
    userId: "RP2003",
    name: "Sneha Paul",
    phone: "+91 90111 22003",
    email: "sneha.report@gmail.com",
    report: "A fake payment confirmation screenshot was submitted for review.",
  },
  {
    id: "report-4",
    userId: "RP2004",
    name: "Kunal Dey",
    phone: "+91 90111 22004",
    email: "kunal.report@gmail.com",
    report: "Multiple account login attempts triggered a manual safety report.",
  },
  {
    id: "report-5",
    userId: "RP2005",
    name: "Puja Das",
    phone: "+91 90111 22005",
    email: "puja.report@gmail.com",
    report: "Profile details mismatch was flagged during account verification.",
  },
  {
    id: "report-6",
    userId: "RP2006",
    name: "Milan Kar",
    phone: "+91 90111 22006",
    email: "milan.report@gmail.com",
    report:
      "Repeated call-spam activity was reported by multiple users in one day.",
  },
  {
    id: "report-7",
    userId: "RP2007",
    name: "Ankita Ghosh",
    phone: "+91 90111 22007",
    email: "ankita.report@gmail.com",
    report:
      "Account photo and identity details did not match during profile review.",
  },
  {
    id: "report-8",
    userId: "RP2008",
    name: "Debojit Naha",
    phone: "+91 90111 22008",
    email: "debojit.report@gmail.com",
    report:
      "User requested an off-platform payment and triggered a safety escalation.",
  },
  {
    id: "report-9",
    userId: "RP2009",
    name: "Nusrat Ali",
    phone: "+91 90111 22009",
    email: "nusrat.report@gmail.com",
    report:
      "Harassment complaint was submitted after repeated unwanted messages.",
  },
  {
    id: "report-10",
    userId: "RP2010",
    name: "Sourav Paul",
    phone: "+91 90111 22010",
    email: "sourav.report@gmail.com",
    report:
      "Wallet transaction screenshots were reported as manipulated by support staff.",
  },
  {
    id: "report-11",
    userId: "RP2011",
    name: "Priyanka Dey",
    phone: "+91 90111 22011",
    email: "priyanka.report@gmail.com",
    report:
      "KYC document upload failed validation and was sent for manual investigation.",
  },
  {
    id: "report-12",
    userId: "RP2012",
    name: "Imran Khan",
    phone: "+91 90111 22012",
    email: "imran.report@gmail.com",
    report:
      "User was flagged for creating duplicate accounts using similar contact details.",
  },
  {
    id: "report-13",
    userId: "RP2013",
    name: "Shreya Mitra",
    phone: "+91 90111 22013",
    email: "shreya.report@gmail.com",
    report:
      "A refund dispute was reported after a failed premium feature activation.",
  },
  {
    id: "report-14",
    userId: "RP2014",
    name: "Rakesh Das",
    phone: "+91 90111 22014",
    email: "rakesh.report@gmail.com",
    report:
      "The moderation queue received several reports for threatening language.",
  },
  {
    id: "report-15",
    userId: "RP2015",
    name: "Monika Roy",
    phone: "+91 90111 22015",
    email: "monika.report@gmail.com",
    report:
      "A suspicious login location alert was escalated as a security report.",
  },
];

const initialMembers = memberSeed.map((member, idx) => ({
  ...member,
  userId: `HT${String(idx + 1).padStart(4, "0")}`,
  avatarUrl: "",
  visiblePhone: visiblePhoneNumbers[idx],
  totalTransactions: transactionTotals[idx],
  numberOfCalls: callCounts[idx],
  agencyPanelEmail: buildAgencyUserPanelEmail(idx),
  adminPanelEmail: buildAdminUserPanelEmail(idx),
}));

const buildMaskedPhone = (countryCode, phone) => {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  const ccDigits = String(countryCode || "").replace(/\D/g, "");
  const cc = ccDigits ? `+${ccDigits}` : "";
  const base = digits.length > 10 ? digits.slice(-10) : digits;
  const first4 = base.slice(0, 4);
  const last2 = base.slice(-2);
  return `${cc} ${first4} XXXX ${last2}`.trim();
};

const buildFullPhone = (countryCode, phone) => {
  if (!phone) return "";
  const raw = String(phone);
  if (raw.trim().startsWith("+")) return raw;
  const ccDigits = String(countryCode || "").replace(/\D/g, "");
  const cc = ccDigits ? `+${ccDigits} ` : "";
  return `${cc}${raw}`.trim();
};

const resolveDisplayName = (user) => {
  const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
  return fullName || user.username || user.email || "User";
};

function buildAgencyUserPanelEmail(idx) {
  return "paularpitXXXX@gmail.com";
}

function buildAdminUserPanelEmail() {
  return "paularpita481@gmail.com";
}

function buildTransactionHistoryEntries(member, idx) {
  const source = String(member?.userId || member?.email || idx + 1);
  const seed = Array.from(source).reduce(
    (sum, char) => sum + char.charCodeAt(0),
    0,
  );

  return Array.from({ length: 65 }, (_, entryIdx) => {
    const date = new Date(2026, 2, 27 - ((seed + entryIdx * 3) % 18));
    const formattedDate = new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
    const transactionId = `TXN-${String(seed % 10000).padStart(4, "0")}-${String(entryIdx + 1).padStart(2, "0")}`;
    const amount = 450 + ((seed * (entryIdx + 2)) % 3600);

    return {
      date: formattedDate,
      transactionId,
      amount: `Rs. ${new Intl.NumberFormat("en-IN").format(amount)}`,
    };
  });
}

function buildUserPanelRows(showAdminColumns) {
  return userPanelDemoSeed.map((user, idx) => ({
    ...user,
    avatarUrl: "",
    visiblePhone: user.phone,
    blocked: String(user.status || "").toLowerCase() === "blocked",
    onlineStatus: "Offline",
    agencyPanelEmail: buildAgencyUserPanelEmail(idx),
    adminPanelEmail: buildAdminUserPanelEmail(idx),
    totalTransactions: 0,
    numberOfCalls: 0,
    email: `userpanel${idx + 1}@demo.local`,
  }));
}

const mapAppUsersToUserPanelRows = (users = []) =>
  users.map((user, idx) => ({
    id: user._id,
    userId: user.userId || `UP${String(idx + 1).padStart(4, "0")}`,
    name: user.name || resolveDisplayName(user),
    phone: buildMaskedPhone(user.countryCode, user.phone),
    visiblePhone:
      buildFullPhone(user.countryCode, user.phone) ||
      buildMaskedPhone(user.countryCode, user.phone),
    avatarUrl: user.avatar || "",
    blocked: Boolean(user.blocked),
    onlineStatus: user.blocked
      ? "Offline"
      : user.isOnline
        ? "Online"
        : "Offline",
    lastSeenAt: user.lastSeenAt || null,
    status: user.blocked ? "Blocked" : "Active",
    totalTransactions: 0,
    numberOfCalls: 0,
    email: user.email || `userpanel${idx + 1}@hottalk.in`,
    agencyPanelEmail: user.email || buildAgencyUserPanelEmail(idx),
    adminPanelEmail: user.email || buildAdminUserPanelEmail(idx),
    points: typeof user.points === "number" ? user.points : 0,
  }));

const getMemberKey = (member) => member?.id || member?.userId || member?.email;

const mapUsersToMembers = (users = []) =>
  users.map((user, idx) => {
    const totalTransactions =
      transactionTotals[idx % transactionTotals.length] ?? 0;
    const numberOfCalls = callCounts[idx % callCounts.length] ?? 0;
    return {
      id: user._id,
      userId: user.username || `HT${String(idx + 1).padStart(4, "0")}`,
      name: resolveDisplayName(user),
      email: user.email || `user${idx + 1}@hottalk.in`,
      phone: buildMaskedPhone(user.countryCode, user.phone),
      visiblePhone:
        buildFullPhone(user.countryCode, user.phone) ||
        buildMaskedPhone(user.countryCode, user.phone),
      avatarUrl: user.avatar || "",
      blocked: Boolean(user.blocked),
      onlineStatus: user.blocked
        ? "Offline"
        : user.isOnline
          ? "Online"
          : "Offline",
      lastSeenAt: user.lastSeenAt || null,
      status: user.blocked ? "Blocked" : "Active",
      totalTransactions,
      numberOfCalls,
      walletBalance:
        typeof user.walletBalance === "number" ? user.walletBalance : 0,
      points: typeof user.points === "number" ? user.points : 0,
      agencyPanelEmail: buildAgencyUserPanelEmail(idx),
      adminPanelEmail: buildAdminUserPanelEmail(idx),
    };
  });

const initialsFor = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();

const getPresenceState = (status) => {
  const normalizedStatus = String(status || "")
    .trim()
    .toLowerCase();
  const isOnline =
    normalizedStatus === "active" ||
    normalizedStatus === "online" ||
    normalizedStatus === "true";

  return {
    label: isOnline ? "Online" : "Offline",
    className: isOnline ? "status--online" : "status--offline",
  };
};

function Avatar({ name, avatarUrl }) {
  const colors = ["#7f6cf3", "#52b4d3", "#f58f7c", "#6abf69", "#d980d4"];
  const color = colors[name.length % colors.length];
  if (avatarUrl) {
    return (
      <div className="avatar" style={{ backgroundColor: color }}>
        <img
          src={avatarUrl}
          alt={name}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      </div>
    );
  }
  return (
    <div className="avatar" style={{ backgroundColor: color }}>
      {initialsFor(name)}
    </div>
  );
}

const ActionIcons = ({
  onDelete,
  onBlock,
  onShow,
  isBlocked,
  showViewAction = true,
}) => (
  <div className="actions-row" aria-label="Actions">
    <button
      className="icon-btn"
      title={isBlocked ? "Unblock" : "Block"}
      onClick={onBlock}
      type="button"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="m7 7 10 10" />
      </svg>
    </button>
    <button
      className="icon-btn"
      title="Delete"
      onClick={onDelete}
      type="button"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 6 5 6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
        <path d="m8 6 .8-2h6.4l.8 2" />
        <path d="M18 6v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V6" />
      </svg>
    </button>
    {showViewAction ? (
      <button className="icon-btn" title="Show" onClick={onShow} type="button">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
          <circle cx="12" cy="12" r="2.8" />
        </svg>
      </button>
    ) : null}
  </div>
);

const TransactionIconButton = ({ onClick }) => (
  <button
    className="icon-btn table-icon-button"
    title="Transactions"
    type="button"
    onClick={onClick}
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </svg>
  </button>
);

function ReportDetailsModal({ row, onClose, title }) {
  if (!row) return null;

  return (
    <div
      className="report-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      onClick={onClose}
    >
      <div
        className="report-modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="report-modal-header">
          <div className="report-modal-title-wrap">
            <span className="report-modal-badge">{title}</span>
            <h3 id="report-modal-title">User Report Details</h3>
          </div>
          <button
            className="report-modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        <div className="report-modal-body">
          <div className="report-modal-row">
            <span className="report-modal-label">User ID</span>
            <span className="report-modal-value">{row.userId}</span>
          </div>
          <div className="report-modal-row">
            <span className="report-modal-label">Name</span>
            <span className="report-modal-value">{row.name}</span>
          </div>
          <div className="report-modal-row">
            <span className="report-modal-label">Phone</span>
            <span className="report-modal-value">{row.phone}</span>
          </div>
          <div className="report-modal-row">
            <span className="report-modal-label">Email</span>
            <span className="report-modal-value">{row.email}</span>
          </div>
          <div className="report-modal-row report-modal-row--full">
            <span className="report-modal-label">Report</span>
            <span className="report-modal-value">{row.report}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatBroadcastTime(isoString) {
  if (!isoString) return "";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoString));
  } catch {
    return "";
  }
}

function MessagePanel({ source, title }) {
  const { messages: sentMessages, sendMessage } =
    useSharedBroadcastMessages(source);
  const [draft, setDraft] = useState("");

  const handleSubmit = () => {
    const text = draft.trim();
    if (!text) return;
    sendMessage(text);
    setDraft("");
  };

  return (
    <div className="broadcast-section">
      <div className="broadcast-composer">
        <div className="broadcast-section-head">
          <span className="broadcast-badge">{title}</span>
          <h2>Broadcast Message</h2>
          <p>Send a message to all active users on the platform.</p>
        </div>

        <div className="broadcast-compose-area">
          <textarea
            className="broadcast-input"
            placeholder={`Write a ${title.toLowerCase()} message here…`}
            rows={4}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSubmit();
              }
            }}
          />
          <button
            className="broadcast-send-btn"
            type="button"
            onClick={handleSubmit}
          >
            Send
          </button>
        </div>
      </div>

      <div className="broadcast-section-head">
        <span className="broadcast-badge broadcast-badge--soft">
          Sent History
        </span>
        <h2>Recent Messages</h2>
        <p>Only {title.toLowerCase()} broadcasts are shown on this page.</p>
      </div>

      <div className="broadcast-list">
        {sentMessages.length ? (
          sentMessages.map((message) => (
            <article key={message.id} className="broadcast-item">
              <div className="broadcast-item-top">
                <span className="broadcast-item-source">{title}</span>
                <time className="broadcast-item-time">
                  {formatBroadcastTime(message.createdAt)}
                </time>
              </div>
              <p className="broadcast-item-text">{message.text}</p>
            </article>
          ))
        ) : (
          <div className="broadcast-empty">
            No {title.toLowerCase()} broadcast has been sent yet.
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN DashboardPage COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
function DashboardPage({
  StorageComponent,
  showAdminColumns = false,
  authUser = null,
  onShowUser = () => {},
  onOpenMessages = () => {},
  onLogout = () => {},
  onBackToMembers = () => {},
  view = "dashboard",
  selectedUser = null,
}) {
  const [rows, setRows] = useState([]);
  const [userPanelRows, setUserPanelRows] = useState(() =>
    buildUserPanelRows(showAdminColumns),
  );
  const [blocked, setBlocked] = useState(new Set());
  const [isDashboardMenuOpen, setIsDashboardMenuOpen] = useState(false);
  const [isReportView, setIsReportView] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [transactionHistoryState, setTransactionHistoryState] = useState(null);
  const [selectedReportRow, setSelectedReportRow] = useState(null);
  const [selectedPanel, setSelectedPanel] = useState(() =>
    view === "storage" ? "host" : null,
  );
  const submittedReportRows = useSharedReports();
  const reportRows = useMemo(
    () => [...submittedReportRows, ...reportDemoRows],
    [submittedReportRows],
  );
  const reportNavLabel = "View report";
  const messageNavLabel = showAdminColumns ? "Admin message" : "Agency message";
  const totalMembers = rows.length;
  const isMessageView = view === "messages";
  const isHostPanelActive =
    !isReportView &&
    (view === "storage" || (view === "dashboard" && selectedPanel === "host"));
  const isUserPanelActive =
    !isReportView && view === "dashboard" && selectedPanel === "user";
  const isTransactionHistoryView =
    showAdminColumns && isUserPanelActive && Boolean(transactionHistoryState);
  const shouldShowMembersTable = isHostPanelActive || isUserPanelActive;
  const isDashboardMenuVisible =
    !isReportView &&
    (isDashboardMenuOpen || (!isMessageView && selectedPanel !== null));
  const activeNav = isMessageView
    ? messageNavLabel
    : isReportView
      ? reportNavLabel
      : "Dashboard";
  const topbarTitle =
    view === "storage"
      ? "View"
      : isMessageView
        ? messageNavLabel
        : isReportView
          ? reportNavLabel
          : isTransactionHistoryView
            ? "Transaction History"
            : isHostPanelActive
              ? "Host Panel"
              : isUserPanelActive
                ? "User Panel"
                : "Dashboard";
  const showUserPanelEmailColumn = isUserPanelActive;
  const showUserPanelTransactionsColumn = showAdminColumns && isUserPanelActive;
  const showUserStatusColumn = isUserPanelActive;
  const showHostTransactionColumns = showAdminColumns && isHostPanelActive;
  const showStatusColumn = isHostPanelActive;
  const showViewAction = isHostPanelActive;
  const selectedTransactionMember = transactionHistoryState?.member || null;
  const transactionHistoryEntries = transactionHistoryState?.entries || [];
  const totalUserPanelRows = userPanelRows.length;
  const reportModalTitle = showAdminColumns ? "Admin report" : "Agency report";

  // ── authUser data for HostVideoCallListener ─────────────────────────────
  // ✅ FIX: authUser._id is now saved by writeDashboardSession (RootApp.jsx).
  // auth.js sendTokenResponse now returns _id as a plain string in the user object.
  // We no longer fall back to email — that caused the socket room mismatch where
  // the host joined "host_email@example.com" but the user called "host_64f3abc...".
  const hostId = authUser?._id || authUser?.id || "";
  const hostName = authUser?.label || authUser?.email || "Host";

  if (!hostId) {
    console.error(
      "[DashboardPage] ⚠️  hostId is empty — incoming video calls will NOT work. " +
        "Check that auth.js sendTokenResponse returns _id and " +
        "writeDashboardSession in RootApp.jsx saves it.",
    );
  }

  useEffect(() => {
    if (view === "storage") {
      setSelectedPanel("host");
      setIsReportView(false);
      setTransactionHistoryState(null);
    }
    setSelectedReportRow(null);
    setIsMobileSidebarOpen(false);
  }, [view]);

  useEffect(() => {
    setUserPanelRows(buildUserPanelRows(showAdminColumns));
  }, [showAdminColumns]);

  useEffect(() => {
    let isActive = true;

    const loadUserPanelRows = async (fallbackToSeed = false) => {
      try {
        const data = await userManagementAPI.getAllUsers();
        if (!isActive) return;

        if (data?.success && Array.isArray(data.users) && data.users.length) {
          setUserPanelRows(mapAppUsersToUserPanelRows(data.users));
        } else if (fallbackToSeed) {
          setUserPanelRows(buildUserPanelRows(showAdminColumns));
        }
      } catch {
        if (!isActive || !fallbackToSeed) return;
        setUserPanelRows(buildUserPanelRows(showAdminColumns));
      }
    };

    loadUserPanelRows(true);

    const interval = window.setInterval(() => {
      loadUserPanelRows(false);
    }, DASHBOARD_PRESENCE_REFRESH_MS);

    return () => {
      isActive = false;
      window.clearInterval(interval);
    };
  }, [showAdminColumns]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setIsMobileSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isMobileSidebarOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileSidebarOpen(false);
      }
    };

    const previousBodyOverflow = document.body.style.overflow;

    if (window.innerWidth <= 900) {
      document.body.style.overflow = "hidden";
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileSidebarOpen]);

  useEffect(() => {
    if (!selectedReportRow) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedReportRow(null);
      }
    };

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedReportRow]);

  const handleMobileSidebarToggle = () => {
    setIsMobileSidebarOpen((current) => !current);
  };

  const handleMobileSidebarClose = () => {
    setIsMobileSidebarOpen(false);
  };

  const handleDashboardClick = () => {
    setIsReportView(false);
    setIsDashboardMenuOpen((current) => !current);
  };

  const handleHostPanelClick = () => {
    setIsReportView(false);
    setTransactionHistoryState(null);
    setSelectedReportRow(null);
    setSelectedPanel("host");
    setIsDashboardMenuOpen(true);
    setIsMobileSidebarOpen(false);
    onBackToMembers();
  };

  const handleUserPanelClick = () => {
    setIsReportView(false);
    setTransactionHistoryState(null);
    setSelectedReportRow(null);
    setSelectedPanel("user");
    setIsDashboardMenuOpen(true);
    setIsMobileSidebarOpen(false);
    onBackToMembers();
  };

  const handleReportClick = () => {
    setIsReportView(true);
    setTransactionHistoryState(null);
    setSelectedReportRow(null);
    setSelectedPanel(null);
    setIsDashboardMenuOpen(false);
    setIsMobileSidebarOpen(false);
    onBackToMembers();
  };

  const handleMessagesClick = () => {
    setIsReportView(false);
    setTransactionHistoryState(null);
    setSelectedReportRow(null);
    setIsMobileSidebarOpen(false);
    onOpenMessages();
  };

  const handleLogoutClick = () => {
    setIsMobileSidebarOpen(false);
    onLogout();
  };

  const handleOpenTransactionHistory = (member, idx) => {
    setTransactionHistoryState({
      member,
      entries: buildTransactionHistoryEntries(member, idx),
    });
  };

  const handleCloseTransactionHistory = () => {
    setTransactionHistoryState(null);
  };

  const handleOpenReportDetails = (row) => {
    setSelectedReportRow(row);
    setIsMobileSidebarOpen(false);
  };

  const handleCloseReportDetails = () => {
    setSelectedReportRow(null);
  };

  const handleDelete = async (member, source = "host") => {
    const memberKey = getMemberKey(member);
    if (source === "user") {
      if (!member?.id) {
        setUserPanelRows((current) =>
          current.filter((row) => getMemberKey(row) !== memberKey),
        );
        setBlocked((current) => {
          const next = new Set(current);
          next.delete(memberKey);
          return next;
        });
        return;
      }

      try {
        await userManagementAPI.deleteUser(member.id);
        setUserPanelRows((current) =>
          current.filter((row) => getMemberKey(row) !== memberKey),
        );
        setBlocked((current) => {
          const next = new Set(current);
          next.delete(memberKey);
          return next;
        });
      } catch (error) {
        console.error("Delete app user failed:", error);
      }
      return;
    }
    if (!member?.id) {
      setRows((current) => current.filter((row) => row.email !== member.email));
      return;
    }
    try {
      await profileAPI.deleteUser(member.id);
      setRows((current) => current.filter((row) => row.id !== member.id));
    } catch (error) {
      console.error("Delete user failed:", error);
    }
  };

  const handleBlock = async (member, source = "host") => {
    const memberKey = getMemberKey(member);
    if (source === "user") {
      const isBlocked =
        blocked.has(memberKey) ||
        Boolean(member?.blocked) ||
        String(member?.status || "").toLowerCase() === "blocked";
      const nextBlocked = !isBlocked;

      if (!member?.id) {
        setBlocked((current) => {
          const next = new Set(current);
          if (nextBlocked) next.add(memberKey);
          else next.delete(memberKey);
          return next;
        });
        setUserPanelRows((current) =>
          current.map((row) =>
            getMemberKey(row) === memberKey
              ? {
                  ...row,
                  blocked: nextBlocked,
                  status: nextBlocked ? "Blocked" : "Active",
                  onlineStatus: nextBlocked ? "Offline" : row.onlineStatus,
                }
              : row,
          ),
        );
        return;
      }

      try {
        if (nextBlocked) {
          await userManagementAPI.blockUser(member.id);
        } else {
          await userManagementAPI.unblockUser(member.id);
        }
        setBlocked((current) => {
          const next = new Set(current);
          if (nextBlocked) next.add(memberKey);
          else next.delete(memberKey);
          return next;
        });
        setUserPanelRows((current) =>
          current.map((row) =>
            getMemberKey(row) === memberKey
              ? {
                  ...row,
                  blocked: nextBlocked,
                  status: nextBlocked ? "Blocked" : "Active",
                  onlineStatus: nextBlocked ? "Offline" : row.onlineStatus,
                }
              : row,
          ),
        );
      } catch (error) {
        console.error("Block/unblock app user failed:", error);
      }
      return;
    }

    const isBlocked = blocked.has(memberKey) || Boolean(member?.blocked);
    const nextBlocked = !isBlocked;

    if (!member?.id) {
      setBlocked((current) => {
        const next = new Set(current);
        if (nextBlocked) next.add(memberKey);
        else next.delete(memberKey);
        return next;
      });
      setRows((current) =>
        current.map((row) =>
          getMemberKey(row) === memberKey
            ? {
                ...row,
                blocked: nextBlocked,
                status: nextBlocked ? "Blocked" : "Active",
                onlineStatus: nextBlocked ? "Offline" : row.onlineStatus,
              }
            : row,
        ),
      );
      return;
    }

    try {
      if (nextBlocked) {
        await profileAPI.blockUser(member.id);
      } else {
        await profileAPI.unblockUser(member.id);
      }
      setBlocked((current) => {
        const next = new Set(current);
        if (nextBlocked) next.add(memberKey);
        else next.delete(memberKey);
        return next;
      });
      setRows((current) =>
        current.map((row) =>
          getMemberKey(row) === memberKey
            ? {
                ...row,
                blocked: nextBlocked,
                status: nextBlocked ? "Blocked" : "Active",
                onlineStatus: nextBlocked ? "Offline" : row.onlineStatus,
              }
            : row,
        ),
      );
    } catch (error) {
      console.error("Block/unblock host failed:", error);
    }
  };

  useEffect(() => {
    let isActive = true;

    const loadMembers = async () => {
      try {
        const data = await profileAPI.getAllUsers();
        if (!isActive) return;
        if (data?.success && Array.isArray(data.users)) {
          setRows(mapUsersToMembers(data.users));
        }
      } catch {
        if (!isActive) return;
        setRows(initialMembers);
      }
    };

    loadMembers();

    const interval = window.setInterval(() => {
      loadMembers();
    }, DASHBOARD_PRESENCE_REFRESH_MS);

    return () => {
      isActive = false;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div
      className={`shell${isMobileSidebarOpen ? " mobile-sidebar-open" : ""}`}
    >
      {/*
        ── HostVideoCallListener ─────────────────────────────────────────────
        This component runs in the background and listens for incoming video
        calls from users via Socket.IO. When a user taps "Talk Now" on the
        User app, this component will receive the call and show an
        Accept / Decline popup to the logged-in host.

        currentHostId  →  the host's unique MongoDB _id (from authUser)
        currentHostName →  display name shown in call screens
      */}
      <HostVideoCallListener
        currentHostId={hostId}
        currentHostName={hostName}
      />

      {/* ── Mobile overlay ─────────────────────────────────────────────────── */}
      {isMobileSidebarOpen && (
        <div
          className="mobile-sidebar-overlay"
          aria-hidden="true"
          onClick={handleMobileSidebarClose}
        />
      )}

      {/* ── Sidebar ────────────────────────────────────────────────────────── */}
      <aside
        className={`sidebar${isMobileSidebarOpen ? " sidebar--mobile-open" : ""}`}
        id="dashboard-sidebar"
        aria-label="Dashboard navigation"
      >
        <div className="brand-wrap">
          <div className="mobile-sidebar-header">
            <div className="brand">
              <div className="brand-mark" />
              <div className="brand-sub">Dashboard</div>
            </div>
          </div>

          <button
            className="mobile-sidebar-close"
            type="button"
            onClick={handleMobileSidebarClose}
            aria-label="Close dashboard menu"
          >
            Close
          </button>
        </div>

        <nav className="nav">
          <div className="nav-group">
            <button
              className={`nav-item ${activeNav === "Dashboard" ? "nav-item--active" : ""}`}
              onClick={handleDashboardClick}
              type="button"
              aria-expanded={isDashboardMenuVisible}
              aria-controls="dashboard-submenu"
            >
              <span className="nav-bullet" />
              Dashboard
            </button>

            {isDashboardMenuVisible ? (
              <div className="nav-submenu" id="dashboard-submenu">
                <button
                  className={`nav-subitem ${isHostPanelActive ? "nav-subitem--active" : ""}`}
                  onClick={handleHostPanelClick}
                  type="button"
                >
                  <span className="nav-subbullet" />
                  Host Panel
                </button>
                <button
                  className={`nav-subitem ${isUserPanelActive ? "nav-subitem--active" : ""}`}
                  onClick={handleUserPanelClick}
                  type="button"
                >
                  <span className="nav-subbullet" />
                  User Panel
                </button>
              </div>
            ) : null}
          </div>

          <button
            className={`nav-item ${activeNav === messageNavLabel ? "nav-item--active" : ""}`}
            onClick={handleMessagesClick}
            type="button"
          >
            <span className="nav-bullet" />
            {messageNavLabel}
          </button>

          <button
            className={`nav-item ${activeNav === reportNavLabel ? "nav-item--active" : ""}`}
            onClick={handleReportClick}
            type="button"
          >
            <span className="nav-bullet" />
            {reportNavLabel}
          </button>

          <button
            className="nav-item"
            onClick={handleLogoutClick}
            type="button"
          >
            <span className="nav-bullet" />
            Log out
          </button>
        </nav>
      </aside>

      {/* ── Main content ───────────────────────────────────────────────────── */}
      <main className="content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-sidebar-toggle"
              type="button"
              onClick={handleMobileSidebarToggle}
              aria-label={
                isMobileSidebarOpen
                  ? "Close dashboard menu"
                  : "Open dashboard menu"
              }
              aria-expanded={isMobileSidebarOpen}
              aria-controls="dashboard-sidebar"
            >
              <span />
              <span />
              <span />
            </button>
            <div className="topbar-title">{topbarTitle}</div>
          </div>

          <div className="topbar-right">
            <div className="search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input type="search" placeholder="Search..." />
            </div>
            <div className="avatar small">HT</div>
            <div className="topbar-user">
              <div className="topbar-name">
                {authUser?.email || "hottalk@gmail.com"}
              </div>
              <div className="topbar-role">
                {authUser?.dashboardRole || "Admin account"}
              </div>
            </div>
          </div>
        </header>

        <section className="panel">
          {view === "storage" ? (
            <>
              <div className="panel-actions">
                <div className="panel-title">
                  <h2>{selectedUser?.name || "View"}</h2>
                </div>
                <div className="panel-buttons">
                  <button
                    className="login-btn"
                    type="button"
                    onClick={handleHostPanelClick}
                  >
                    Back to members
                  </button>
                </div>
              </div>
              <StorageComponent user={selectedUser} />
            </>
          ) : isMessageView ? (
            <MessagePanel
              source={showAdminColumns ? "admin" : "agency"}
              title={showAdminColumns ? "Admin" : "Agency"}
            />
          ) : isReportView ? (
            <>
              <div className="panel-actions">
                <div className="panel-title">
                  <h2>View Report</h2>
                  <div className="counts">
                    <div>
                      Total reports: <strong>{reportRows.length}</strong>
                    </div>
                    <div>
                      Demo data: <strong>Enabled</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="table-wrap table-wrap--reports">
                <table className="table--dashboard table--reports">
                  <thead>
                    <tr>
                      <th>User ID</th>
                      <th>Name</th>
                      <th>Phone No</th>
                      <th>Email</th>
                      <th>Report</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportRows.map((row) => (
                      <tr key={row.id}>
                        <td>{row.userId}</td>
                        <td>{row.name}</td>
                        <td>{row.phone}</td>
                        <td>{row.email}</td>
                        <td className="report-cell">{row.report}</td>
                        <td>
                          <button
                            className="icon-btn"
                            type="button"
                            title="View details"
                            onClick={() => handleOpenReportDetails(row)}
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Z" />
                              <circle cx="12" cy="12" r="2.8" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : isTransactionHistoryView ? (
            <>
              <div className="panel-actions">
                <div className="panel-title">
                  <h2>
                    Transaction History
                    {selectedTransactionMember
                      ? ` — ${selectedTransactionMember.name}`
                      : ""}
                  </h2>
                  <div className="counts">
                    <div>
                      Total entries:{" "}
                      <strong>{transactionHistoryEntries.length}</strong>
                    </div>
                  </div>
                </div>
                <div className="panel-buttons">
                  <button
                    className="login-btn"
                    type="button"
                    onClick={handleCloseTransactionHistory}
                  >
                    Back to User Panel
                  </button>
                </div>
              </div>

              <div className="table-wrap">
                <table className="table--dashboard">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Transaction ID</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactionHistoryEntries.map((entry, idx) => (
                      <tr key={idx}>
                        <td>{entry.date}</td>
                        <td>{entry.transactionId}</td>
                        <td>{entry.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : shouldShowMembersTable ? (
            <>
              <div className="panel-actions">
                <div className="panel-title">
                  <h2>{isHostPanelActive ? "Host Panel" : "User Panel"}</h2>
                  <div className="counts">
                    <div>
                      Total {isHostPanelActive ? "hosts" : "users"}:{" "}
                      <strong>
                        {isHostPanelActive ? totalMembers : totalUserPanelRows}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="table-wrap">
                <table className="table--dashboard">
                  <thead>
                    <tr>
                      <th>{isHostPanelActive ? "Host ID" : "User ID"}</th>
                      <th>Avatar</th>
                      <th>Name</th>
                      <th>Phone No</th>
                      {showUserPanelEmailColumn ? <th>Email</th> : null}
                      {showUserPanelTransactionsColumn ? (
                        <th>Transactions</th>
                      ) : null}
                      {showHostTransactionColumns ? (
                        <th>Total transaction</th>
                      ) : null}
                      {showHostTransactionColumns ? (
                        <th>Number of calls</th>
                      ) : null}
                      <th>Action button</th>
                      {showStatusColumn ? <th>Status</th> : null}
                      {showUserStatusColumn ? <th>Status</th> : null}
                    </tr>
                  </thead>
                  <tbody>
                    {(isHostPanelActive ? rows : userPanelRows).map(
                      (member, idx) => {
                        const memberKey = getMemberKey(member);
                        const isBlocked = Boolean(member.blocked);
                        const presence = getPresenceState(
                          isBlocked
                            ? "Offline"
                            : (member.onlineStatus ?? member.status),
                        );
                        return (
                          <tr
                            key={memberKey}
                            className={isBlocked ? "row-blocked" : ""}
                          >
                            <td>
                              {member.userId ||
                                `HT${String(idx + 1).padStart(4, "0")}`}
                            </td>
                            <td>
                              <Avatar
                                name={member.name}
                                avatarUrl={member.avatarUrl}
                              />
                            </td>
                            <td>{member.name}</td>
                            <td>
                              {showAdminColumns
                                ? member.visiblePhone
                                : member.phone}
                            </td>
                            {showUserPanelEmailColumn ? (
                              <td>{isHostPanelActive ? null : member.email}</td>
                            ) : null}
                            {showUserPanelTransactionsColumn &&
                            !isHostPanelActive ? (
                              <td>
                                <TransactionIconButton
                                  onClick={() =>
                                    handleOpenTransactionHistory(member, idx)
                                  }
                                />
                              </td>
                            ) : null}
                            {showHostTransactionColumns ? (
                              <td className="cell-metric">{`Rs. ${member.totalTransactions}`}</td>
                            ) : null}
                            {showHostTransactionColumns ? (
                              <td className="cell-metric">
                                {member.numberOfCalls}
                              </td>
                            ) : null}
                            <td>
                              <ActionIcons
                                onDelete={() =>
                                  handleDelete(
                                    member,
                                    isHostPanelActive ? "host" : "user",
                                  )
                                }
                                onBlock={() =>
                                  handleBlock(
                                    member,
                                    isHostPanelActive ? "host" : "user",
                                  )
                                }
                                onShow={() => onShowUser(member)}
                                isBlocked={isBlocked}
                                showViewAction={
                                  showViewAction && isHostPanelActive
                                }
                              />
                            </td>
                            {showStatusColumn && isHostPanelActive ? (
                              <td>
                                <span
                                  className={`status ${presence.className}`}
                                >
                                  {presence.label}
                                </span>
                              </td>
                            ) : null}
                            {showUserStatusColumn && !isHostPanelActive ? (
                              <td>
                                <span
                                  className={`status ${presence.className}`}
                                >
                                  {presence.label}
                                </span>
                              </td>
                            ) : null}
                          </tr>
                        );
                      },
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </section>

        <ReportDetailsModal
          row={selectedReportRow}
          onClose={handleCloseReportDetails}
          title={reportModalTitle}
        />
      </main>
    </div>
  );
}

export default DashboardPage;
