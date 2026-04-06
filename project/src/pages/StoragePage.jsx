import { useState, useEffect } from "react";
import "./Storage.css";
import { DEFAULT_WALLET_BALANCE } from "../sharedWallet.js";
// import { uploadAPI } from '../api.js'
import { uploadAPI } from "../utils/api.js";

const DEFAULT_BALANCE_SUMMARY = {
  withdraw: 0,
  wallet: DEFAULT_WALLET_BALANCE,
};

const baseMediaFiles = [
  {
    name: "Image",
    ago: "2m ago",
    size: "",
    type: "image",
    status: "ok",
    children: [
      {
        name: "image_1.png",
        ago: "1m ago",
        size: "",
        type: "image",
        status: "ok",
        src: "https://picsum.photos/id/1062/1200/800",
      },
      {
        name: "image_2.png",
        ago: "1m ago",
        size: "",
        type: "image",
        status: "ok",
        src: "https://picsum.photos/id/1015/1200/800",
      },
    ],
  },
  {
    name: "Videos",
    ago: "3m ago",
    size: "",
    type: "video",
    status: "ok",
    children: [
      {
        name: "video_1.mp4",
        ago: "Just now",
        size: "",
        type: "video",
        status: "ok",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        name: "video_2.mp4",
        ago: "Just now",
        size: "",
        type: "video",
        status: "ok",
        src: "https://media.w3.org/2010/05/sintel/trailer.mp4",
      },
    ],
  },
  {
    name: "Documents",
    ago: "3 days ago",
    size: "",
    type: "folder",
    status: "ok",
    children: [
      {
        name: "Adhaar card",
        ago: "3 days ago",
        size: "",
        type: "doc",
        status: "ok",
        children: [
          {
            name: "adhaar_front.png",
            ago: "3 days ago",
            size: "",
            type: "image",
            status: "ok",
            src: "https://picsum.photos/seed/adhaar_front/1200/800",
          },
          {
            name: "adhaar_back.png",
            ago: "3 days ago",
            size: "",
            type: "image",
            status: "ok",
            src: "https://picsum.photos/seed/adhaar_back/1200/800",
          },
        ],
      },
      {
        name: "Voter card",
        ago: "3 days ago",
        size: "",
        type: "doc",
        status: "ok",
        children: [
          {
            name: "voter_front.png",
            ago: "3 days ago",
            size: "",
            type: "image",
            status: "ok",
            src: "https://picsum.photos/seed/voter_front/1200/800",
          },
          {
            name: "voter_back.png",
            ago: "3 days ago",
            size: "",
            type: "image",
            status: "ok",
            src: "https://picsum.photos/seed/voter_back/1200/800",
          },
        ],
      },
      {
        name: "Pan card",
        ago: "3 days ago",
        size: "",
        type: "doc",
        status: "ok",
        children: [
          {
            name: "pan_front.png",
            ago: "3 days ago",
            size: "",
            type: "image",
            status: "ok",
            src: "https://picsum.photos/seed/pan_front/1200/800",
          },
          {
            name: "pan_back.png",
            ago: "3 days ago",
            size: "",
            type: "image",
            status: "ok",
            src: "https://picsum.photos/seed/pan_back/1200/800",
          },
        ],
      },
    ],
  },
  {
    name: "Audition video",
    ago: "3 days ago",
    size: "",
    type: "video",
    status: "ok",
    children: [
      {
        name: "audition_video_1.mp4",
        ago: "3 days ago",
        size: "",
        type: "video",
        status: "ok",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        name: "audition_video_2.mp4",
        ago: "3 days ago",
        size: "",
        type: "video",
        status: "ok",
        src: "https://media.w3.org/2010/05/sintel/trailer.mp4",
      },
    ],
  },
];

const makePublicUrl = (id) => `/api/uploads/public/${id}`;

const mapUploadToChild = (upload) => {
  const name = upload.originalName || upload.filename || "file";
  const mime = upload.mimeType || "";
  const isPdf = mime.includes("pdf") || name.toLowerCase().endsWith(".pdf");
  const isVideo = mime.startsWith("video/");
  const type = isPdf ? "pdf" : isVideo ? "video" : "image";
  return {
    name,
    ago: "Just now",
    size: "",
    type,
    status: "ok",
    src: makePublicUrl(upload._id),
  };
};

const buildFilesFromBackend = ({ uploads = [], bank = null }) => {
  const byType = uploads.reduce((acc, item) => {
    const key = item.type || "document";
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const images = (byType.image || []).map(mapUploadToChild);
  const videos = (byType.video || []).map(mapUploadToChild);
  const auditions = (byType.audition || []).map(mapUploadToChild);

  const aadhaarChildren = [];
  if (byType.aadhaar_front?.[0])
    aadhaarChildren.push(mapUploadToChild(byType.aadhaar_front[0]));
  if (byType.aadhaar_back?.[0])
    aadhaarChildren.push(mapUploadToChild(byType.aadhaar_back[0]));

  const voterChildren = [];
  if (byType.voter_front?.[0])
    voterChildren.push(mapUploadToChild(byType.voter_front[0]));
  if (byType.voter_back?.[0])
    voterChildren.push(mapUploadToChild(byType.voter_back[0]));

  const panChildren = [];
  if (byType.pan_front?.[0])
    panChildren.push(mapUploadToChild(byType.pan_front[0]));
  if (byType.pan_back?.[0])
    panChildren.push(mapUploadToChild(byType.pan_back[0]));

  const otherDocs = (byType.document || []).map(mapUploadToChild);

  const documentChildren = [
    {
      name: "Adhaar card",
      ago: "Just now",
      size: "",
      type: "doc",
      status: "ok",
      children: aadhaarChildren,
    },
    {
      name: "Voter card",
      ago: "Just now",
      size: "",
      type: "doc",
      status: "ok",
      children: voterChildren,
    },
    {
      name: "Pan card",
      ago: "Just now",
      size: "",
      type: "doc",
      status: "ok",
      children: panChildren,
    },
    ...otherDocs,
  ];

  const bankDetails = bank
    ? {
        name: "Primary account",
        ago: "Just now",
        size: "",
        type: "bank",
        status: "ok",
        details: {
          bank: bank.bankName || "Bank",
          ifsc: bank.ifsc || "",
          holder: bank.holderName || "Account holder",
          accountNumber: bank.accountNumber || "",
          accountType: bank.accountType || "",
          passbook: byType.passbook?.[0]
            ? {
                name: byType.passbook[0].originalName || "passbook.pdf",
                type: "pdf",
                status: "ok",
                src: makePublicUrl(byType.passbook[0]._id),
              }
            : null,
        },
      }
    : null;

  return [
    {
      name: "Image",
      ago: "Just now",
      size: "",
      type: "image",
      status: "ok",
      children: images,
    },
    {
      name: "Videos",
      ago: "Just now",
      size: "",
      type: "video",
      status: "ok",
      children: videos,
    },
    {
      name: "Documents",
      ago: "Just now",
      size: "",
      type: "folder",
      status: "ok",
      children: documentChildren,
    },
    {
      name: "Audition video",
      ago: "Just now",
      size: "",
      type: "video",
      status: "ok",
      children: auditions,
    },
    {
      name: "Bank details",
      ago: "Just now",
      size: "",
      type: "folder",
      status: "ok",
      children: bankDetails ? [bankDetails] : [],
    },
  ];
};

const buildFiles = (user) => {
  const digits = (user?.phone || "").replace(/\D/g, "");
  const last4 = digits.slice(-4) || "1234";
  const holder = user?.name || "Primary user";
  const primaryAccount = `XXXX-XXXX-${last4}`;

  const bankChildren = [
    {
      name: "Primary account",
      ago: `HDFC Bank · IFSC ${`HDFC000${last4.padStart(4, "0")}`}`,
      size: "",
      type: "bank",
      status: "ok",
      details: {
        bank: "HDFC Bank",
        ifsc: `HDFC000${last4.padStart(4, "0")}`,
        holder,
        accountNumber: primaryAccount,
        accountType: "Savings",
        passbook: {
          name: "passbook.pdf",
          type: "pdf",
          status: "ok",
          src: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        },
      },
    },
  ];

  return [
    ...baseMediaFiles,
    {
      name: "Bank details",
      ago: "7 days ago",
      size: "",
      type: "folder",
      status: "ok",
      children: bankChildren,
    },
  ];
};

const iconPaths = {
  pdf: (
    <path d="M6 2h7l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 0v5h5" />
  ),
  folder: (
    <>
      <path d="M3 6h6l2 2h10v10a2 2 0 0 1-2 2H3Z" />
      <path d="M3 6v12a2 2 0 0 0 2 2h14" />
    </>
  ),
  ppt: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M8 8h4a2 2 0 1 1 0 4H8Z" />
      <path d="M12 12v4" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="m3 16 4-3 3 2 3-2 5 3" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m10 9 6 3-6 3V9Z" />
    </>
  ),
  doc: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 8h10" />
      <path d="M7 12h6" />
      <path d="M7 16h4" />
    </>
  ),
};

function FileRow({
  file,
  isChild = false,
  isOpen = false,
  onToggle,
  onOpen,
  pendingWithdrawAmount = null,
  pendingWithdrawUpi = "",
  onAcceptPendingWithdraw,
  onDeclinePendingWithdraw,
}) {
  const isPreviewable =
    file.type === "image" || file.type === "video" || file.type === "pdf";
  const isLeaf = !file.children;
  const clickable = isPreviewable && isLeaf && typeof onOpen === "function";
  const isBank = file.type === "bank";
  const hasPendingWithdraw =
    isBank && typeof pendingWithdrawAmount === "number";

  return (
    <>
      <div className={`file-row ${isChild ? "file-row--child" : ""}`}>
        <div
          className={`file-main ${clickable ? "file-main--clickable" : ""}`}
          onClick={clickable ? () => onOpen(file) : undefined}
        >
          {file.children ? (
            <button
              className="chevron-btn"
              aria-label={isOpen ? "Collapse" : "Expand"}
              onClick={onToggle}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          ) : (
            <span className="chevron-placeholder" />
          )}
          {file.type !== "bank" && (
            <div className="file-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {iconPaths[file.type] || iconPaths.doc}
              </svg>
            </div>
          )}
          <div className="file-meta">
            {!isBank && (
              <>
                <div className="file-name">{file.name}</div>
                <div className="file-time">{file.ago}</div>
              </>
            )}
            {isBank && file.details && (
              <div className="bank-details">
                <div className="bank-detail-row">
                  <span className="bank-label">Account holder</span>
                  <span className="bank-value">{file.details.holder}</span>
                </div>
                <div className="bank-detail-row">
                  <span className="bank-label">Bank name</span>
                  <span className="bank-value">{file.details.bank}</span>
                </div>
                <div className="bank-detail-row">
                  <span className="bank-label">Account number</span>
                  <span className="bank-value">
                    {file.details.accountNumber}
                  </span>
                </div>
                <div className="bank-detail-row">
                  <span className="bank-label">IFSC code</span>
                  <span className="bank-value">{file.details.ifsc}</span>
                </div>
                <div className="bank-detail-row">
                  <span className="bank-label">Account type</span>
                  <span className="bank-value">{file.details.accountType}</span>
                </div>
                {file.details.passbook && (
                  <div className="bank-detail-row">
                    <span className="bank-label">Passbook</span>
                    <button
                      className="bank-passbook-btn"
                      type="button"
                      onClick={() => onOpen(file.details.passbook)}
                    >
                      View passbook PDF
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="file-actions">
          {file.status === "error" ? (
            <>
              <button className="icon-btn danger" aria-label="Retry">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                  <path d="M21 5v7h-7" />
                </svg>
              </button>
              <span className="badge error">Error</span>
            </>
          ) : file.size && file.size.trim() ? (
            <span className="badge size">{file.size}</span>
          ) : null}
          <button className="icon-btn subtle" aria-label="More" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="5" r="1.6" />
              <circle cx="12" cy="12" r="1.6" />
              <circle cx="12" cy="19" r="1.6" />
            </svg>
          </button>
        </div>
      </div>
      {hasPendingWithdraw && (
        <div
          className={`bank-withdraw-row ${isChild ? "bank-withdraw-row--child" : ""}`}
        >
          <div className="bank-withdraw-summary">
            <div className="bank-withdraw-primary">
              <span className="bank-label">Withdraw amount</span>
              <span className="bank-value">{pendingWithdrawAmount}</span>
            </div>
            {pendingWithdrawUpi ? (
              <div className="bank-withdraw-upi">
                UPI ID : {pendingWithdrawUpi}
              </div>
            ) : null}
          </div>
          <div className="bank-withdraw-actions">
            <button
              className="pill-btn accept"
              type="button"
              onClick={onAcceptPendingWithdraw}
            >
              Accept
            </button>
            <button
              className="pill-btn decline"
              type="button"
              onClick={onDeclinePendingWithdraw}
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function StoragePage({
  user,
  showWithdrawBar = true,
  footerSummary = null,
  balanceSummary = DEFAULT_BALANCE_SUMMARY,
  pendingWithdrawAmount = null,
  pendingWithdrawUpi = "",
  onAcceptPendingWithdraw,
  onDeclinePendingWithdraw,
  allowDownload = false,
}) {
  const [openMap, setOpenMap] = useState({});
  const [amountInput, setAmountInput] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const [files, setFiles] = useState(() => buildFiles(user));

  const toggle = (key) => {
    setOpenMap((current) => ({ ...current, [key]: !current[key] }));
  };

  const openPreview = (file) => {
    setPreview(file);
  };

  const closePreview = () => setPreview(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setPreview(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  useEffect(() => {
    let isActive = true;
    if (!user?.id) {
      setFiles(buildFiles(user));
      return () => {
        isActive = false;
      };
    }

    uploadAPI
      .getByUser(user.id)
      .then((data) => {
        if (!isActive) return;
        if (data?.success) {
          setFiles(
            buildFilesFromBackend({
              uploads: data.uploads || [],
              bank: data.bank || null,
            }),
          );
        } else {
          setFiles(buildFiles(user));
        }
      })
      .catch(() => {
        if (!isActive) return;
        setFiles(buildFiles(user));
      });

    return () => {
      isActive = false;
    };
  }, [user]);

  useEffect(() => {
    if (typeof pendingWithdrawAmount !== "number") return;
    setOpenMap((current) => {
      if (current["Bank details"]) return current;
      return { ...current, "Bank details": true };
    });
  }, [pendingWithdrawAmount]);

  const imagePlaceholder = (name) => {
    const safeText = String(name)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    return (
      "data:image/svg+xml;utf8," +
      encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'>
        <defs>
          <linearGradient id='grad' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' stop-color='#ff2f6d'/>
            <stop offset='60%' stop-color='#ff8a1d'/>
          </linearGradient>
        </defs>
        <rect width='1200' height='800' fill='url(#grad)'/>
        <text x='50%' y='45%' text-anchor='middle' font-size='64' fill='white' font-family='Segoe UI, Arial, sans-serif'>Image preview</text>
        <text x='50%' y='55%' text-anchor='middle' font-size='42' fill='white' font-family='Segoe UI, Arial, sans-serif'>${safeText}</text>
      </svg>`)
    );
  };

  const renderPreview = () => {
    if (!preview) return null;
    const isImage = preview.type === "image";
    const isPdf = preview.type === "pdf";
    const src =
      preview.src || (isImage ? imagePlaceholder(preview.name) : null);
    const canDownload = allowDownload && Boolean(preview.src);
    return (
      <div
        className="preview-overlay"
        onClick={closePreview}
        role="dialog"
        aria-label="Preview"
      >
        <div className="preview-body" onClick={(e) => e.stopPropagation()}>
          <button
            className="preview-close"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closePreview();
            }}
            aria-label="Close preview"
          >
            ×
          </button>
          {isImage ? (
            <img className="preview-media" src={src} alt={preview.name} />
          ) : isPdf ? (
            <embed
              className="preview-media preview-pdf"
              src={src}
              type="application/pdf"
            />
          ) : (
            <video
              className="preview-media preview-video"
              src={src}
              controls
              autoPlay
            >
              Your browser does not support the video tag.
            </video>
          )}
          <div className="preview-meta">
            <div className="preview-name">{preview.name}</div>
            <div className="preview-type">
              {isImage ? "Image" : isPdf ? "PDF" : "Video"} file
            </div>
            {canDownload ? (
              <a
                className="preview-download"
                href={preview.src}
                download={preview.name || "file"}
                target="_blank"
                rel="noreferrer"
              >
                Download
              </a>
            ) : null}
          </div>
        </div>
      </div>
    );
  };

  const renderRows = (list, depth = 0, parentKey = "") =>
    list.map((file) => {
      const key = parentKey ? `${parentKey}/${file.name}` : file.name;
      const hasChildren =
        Array.isArray(file.children) && file.children.length > 0;
      const isOpen = !!openMap[key];
      return (
        <div key={key}>
          <FileRow
            file={file}
            isChild={depth > 0}
            isOpen={isOpen}
            onToggle={hasChildren ? () => toggle(key) : undefined}
            onOpen={openPreview}
            pendingWithdrawAmount={pendingWithdrawAmount}
            pendingWithdrawUpi={pendingWithdrawUpi}
            onAcceptPendingWithdraw={onAcceptPendingWithdraw}
            onDeclinePendingWithdraw={onDeclinePendingWithdraw}
          />
          {hasChildren && isOpen && (
            <div className="file-children">
              {renderRows(file.children, depth + 1, key)}
            </div>
          )}
        </div>
      );
    });

  const handleAccept = () => {
    const amt = parseFloat(amountInput);
    if (Number.isNaN(amt) || amt <= 0) {
      setError("Enter a valid amount");
      return;
    }
    if (amt > balanceSummary.wallet) {
      setError("Amount exceeds wallet");
      return;
    }
    setAmountInput("");
    setError("");
  };

  const handleDecline = () => {
    setAmountInput("");
    setError("");
  };

  return (
    <div className="storage-page">
      <div className="storage-card">
        <div className="storage-title">
          <span>All documents</span>
          <div className="storage-meta">
            <span className="meta-pill">
              Withdraw : {balanceSummary.withdraw}
            </span>
            <span className="meta-pill">Wallet : {balanceSummary.wallet}</span>
          </div>
        </div>
        <div className="files">{renderRows(files)}</div>
        {showWithdrawBar && (
          <div className="withdraw-bar">
            <label className="amount-label" htmlFor="withdraw-amount">
              Withdraw
            </label>
            <input
              id="withdraw-amount"
              className="amount-input"
              type="number"
              min="0"
              step="0.01"
              placeholder="Enter amount"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
            />
            <div className="withdraw-actions">
              <button className="pill-btn accept" onClick={handleAccept}>
                Accept
              </button>
              <button className="pill-btn decline" onClick={handleDecline}>
                Decline
              </button>
            </div>
            {error && <div className="amount-error">{error}</div>}
          </div>
        )}
        {footerSummary && (
          <div className="storage-summary-bar">
            <div className="storage-summary-item">
              <span className="storage-summary-label">User name</span>
              <span className="storage-summary-value">
                {footerSummary.name || "N/A"}
              </span>
            </div>
            <div className="storage-summary-item">
              <span className="storage-summary-label">Call duration</span>
              <span className="storage-summary-value">
                {footerSummary.callDuration || "N/A"}
              </span>
            </div>
          </div>
        )}
      </div>
      {renderPreview()}
    </div>
  );
}

export default StoragePage;
