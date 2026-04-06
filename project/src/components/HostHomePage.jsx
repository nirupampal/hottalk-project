export default function HostHomePage({
  avatarUrl,
  profile,
  users,
  isLoadingUsers = false,
  isProfileComplete,
  onLogoClick,
  onGiftCardClick,
  onCompleteProfile,
  onAvatarClick,
  onLogout,
  onNavigateChatBot,
  renderBottomNav,
  getHostDisplayId,
  footerBrand,
}) {
  return (
    <section className="home-screen" aria-label="Page 5 home">
      <header className="home-header">
        <img
          className="home-logo clickable-logo"
          src="/logo.png"
          alt="LiveCircle logo"
          onClick={onLogoClick}
        />

        <div className="home-user-section">
          {!isProfileComplete ? (
            <button
              type="button"
              className="home-profile-reminder"
              onClick={onCompleteProfile}
              aria-label="Open account page to complete your profile"
            >
              <span className="home-profile-reminder-copy">
                Complete your profile
              </span>
            </button>
          ) : null}

          <button
            type="button"
            className="home-gift-card"
            onClick={onGiftCardClick}
            aria-label="Open gift card page"
          >
            <span className="home-gift-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M19 7h-1.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35A2.99 2.99 0 0 0 10 3C8.34 3 7 4.34 7 6c0 .35.07.69.18 1H6c-1.1 0-2 .9-2 2v2c0 .74.4 1.38 1 1.73V19c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-6.27c.6-.35 1-.99 1-1.73V9c0-1.1-.9-2-2-2Zm-4-2c.55 0 1 .45 1 1s-.45 1-1 1h-2V6c0-.55.45-1 1-1Zm-5 0c.55 0 1 .45 1 1v1H9c-.55 0-1-.45-1-1s.45-1 1-1Zm-3 6V9h4v2H7Zm0 8v-6h4v6H7Zm6 0v-6h4v6h-4Zm5 0h-3v-6h4v6c0 .55-.45 1-1 1Zm1-8h-4V9h4v2Z"
                />
              </svg>
            </span>
            <span className="home-gift-label">Gift card</span>
          </button>

          {avatarUrl ? (
            <img
              className="home-user-avatar clickable-logo"
              src={avatarUrl}
              alt="User avatar"
              onClick={onAvatarClick}
            />
          ) : (
            <div
              className="home-user-avatar empty-avatar"
              onClick={onAvatarClick}
            />
          )}

          <div className="home-user-info">
            <span className="home-user-name">{profile.name || "Riya Sing"}</span>
            <button
              type="button"
              className="home-logout-top"
              onClick={onLogout}
              aria-label="Log out"
            >
              <span className="home-logout-label">Log out</span>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M16 17v2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12v2H4v10zm3-8 4 3-4 3v-2h-7v-2h7V9z"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="home-content">
        <div className="home-list">
          {isLoadingUsers ? (
            <p style={{ textAlign: "center" }}>Loading users...</p>
          ) : users.length === 0 ? (
            <p style={{ textAlign: "center" }}>No users found</p>
          ) : (
            users.map((user) => (
              <div className="home-card" key={user._id}>
                {user.avatar ? (
                  <img className="home-avatar" src={user.avatar} alt="User" />
                ) : (
                  <div className="home-avatar empty-avatar" />
                )}

                <div className="home-info">
                  <span className="home-name">
                    {user.firstName} {user.lastName}
                  </span>

                  <span className="home-upi">
                    Host ID: {getHostDisplayId(user) || "Unavailable"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
        <p className="home-footer">
          {footerBrand}
          <br />
          All rights reserved
        </p>
      </div>

      <button
        type="button"
        className="home-chatbot-button"
        onClick={onNavigateChatBot}
      >
        <img className="home-chatbot" src="/logo_2.png" alt="Support" />
        <span className="home-chatbot-label">Support &amp; Help ?</span>
      </button>

      {renderBottomNav()}
    </section>
  );
}
