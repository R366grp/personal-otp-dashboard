document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");

  app.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <span class="brand-icon">O</span>
        <span>OTP Dashboard</span>
      </div>
      <div class="user-menu">Admin</div>
    </header>

    <main class="dashboard">
      <section class="welcome">
        <p class="eyebrow">PERSONAL WORKSPACE</p>
        <h1>Welcome to your Dashboard</h1>
        <p>Manage your connected email accounts in one place.</p>
      </section>

      <section class="stats">
        <div class="stat-card">
          <span>Total Accounts</span>
          <strong>0</strong>
        </div>
        <div class="stat-card">
          <span>Connected Providers</span>
          <strong>0</strong>
        </div>
        <div class="stat-card">
          <span>Team Members</span>
          <strong>1</strong>
        </div>
      </section>

      <section class="accounts">
        <div class="section-heading">
          <div>
            <h2>Email Accounts</h2>
            <p>Manage your email connections</p>
          </div>
          <button id="addAccount">+ Add Account</button>
        </div>

        <div class="empty-state">
          <div class="empty-icon">✉</div>
          <h3>No email accounts connected</h3>
          <p>Connect Gmail or Outlook to get started.</p>
        </div>
      </section>

      <footer>
        Secure Email OTP Dashboard
        <p>Demo interface · No email access connected yet</p>
      </footer>
    </main>
  `;

  document.getElementById("addAccount").addEventListener("click", () => {
    alert("Email connection will be added in a future step.");
  });
});
