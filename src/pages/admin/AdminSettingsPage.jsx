import React from "react";
import { FiBell, FiLock, FiSave, FiShield, FiSliders, FiUser } from "react-icons/fi";
import ThemeSwitcher from "../../components/theme/ThemeSwitcher.jsx";

const settingsCards = [
  {
    title: "Access Policy",
    description: "Role-based admin and student access is enabled.",
    icon: <FiShield />,
    status: "Active",
  },
  {
    title: "Session Timeout",
    description: "Mock ERP sessions expire automatically after inactivity.",
    icon: <FiLock />,
    status: "45 min",
  },
  {
    title: "Notifications",
    description: "Portal alerts, reminders, and announcements are enabled.",
    icon: <FiBell />,
    status: "Enabled",
  },
  {
    title: "Profile Sync",
    description: "User profile data is simulated through Local Storage.",
    icon: <FiUser />,
    status: "Local",
  },
];

function AdminSettingsPage() {
  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">ERP Configuration</span>
          <h1>Settings</h1>
          <p>
            Manage portal themes, access policies, account preferences,
            notifications, privacy options, and institution-level ERP settings.
          </p>
        </div>

        <div className="contentPageActions">
          <button className="primaryButton" type="button">
            <FiSave />
            Save Settings
          </button>
        </div>
      </div>

      <section className="settingsGrid">
        <article className="dashboardPanel settingsThemePanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Theme</span>
              <h2>Appearance</h2>
            </div>
            <FiSliders />
          </div>

          <p className="settingsText">
            Switch between enterprise-ready themes. Your selection is saved in
            Local Storage and applied instantly across the ERP.
          </p>

          <ThemeSwitcher />
        </article>

        <article className="dashboardPanel">
          <div className="panelHeader compactPanelHeader">
            <div>
              <span className="eyebrow">Security</span>
              <h2>Password change</h2>
            </div>
            <FiLock />
          </div>

          <form className="settingsForm">
            <label>
              <span>Current Password</span>
              <input type="password" placeholder="Current password" />
            </label>
            <label>
              <span>New Password</span>
              <input type="password" placeholder="New password" />
            </label>
            <button className="secondaryButton" type="button">Update Password</button>
          </form>
        </article>
      </section>

      <section className="settingsCardGrid">
        {settingsCards.map((item) => (
          <article className="settingsCard" key={item.title}>
            <span>{item.icon}</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </div>
            <em>{item.status}</em>
          </article>
        ))}
      </section>

      <article className="dashboardPanel">
        <div className="panelHeader compactPanelHeader">
          <div>
            <span className="eyebrow">Preferences</span>
            <h2>Notification settings</h2>
          </div>
        </div>

        <div className="preferenceList">
          <label><input type="checkbox" defaultChecked /> Email alerts for finance reports</label>
          <label><input type="checkbox" defaultChecked /> Attendance shortage notifications</label>
          <label><input type="checkbox" defaultChecked /> Placement announcements</label>
          <label><input type="checkbox" /> Weekly executive digest</label>
        </div>
      </article>
    </section>
  );
}

export default AdminSettingsPage;