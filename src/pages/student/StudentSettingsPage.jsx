import React, { memo, useState } from "react";
import { FiBell, FiLock, FiMoon, FiSave, FiShield, FiUser } from "react-icons/fi";
import ThemeSwitcher from "../../components/theme/ThemeSwitcher.jsx";

const preferenceGroups = [
  {
    title: "Email notifications",
    description: "Receive academic alerts, assignment reminders, and fee notices by email.",
  },
  {
    title: "SMS reminders",
    description: "Get urgent deadline reminders and exam alerts on your registered phone.",
  },
  {
    title: "Placement updates",
    description: "Receive placement drive and eligibility notifications from the career cell.",
  },
];

function StudentSettingsPage() {
  const [preferences, setPreferences] = useState({
    email: true,
    sms: true,
    placement: false,
  });

  function togglePreference(key) {
    setPreferences((current) => ({
      ...current,
      [key]: !current[key],
    }));
  }

  return (
    <div className="studentSettingsPage">
      <section className="studentHeroPanel settingsHero">
        <div>
          <p className="eyebrow">Student Preferences</p>
          <h1 className="pageTitle">Settings</h1>
          <p className="pageSubtitle">
            Manage theme, notification preferences, account security, privacy, and student portal
            options.
          </p>
        </div>

        <button className="primaryActionButton" type="button">
          <FiSave /> Save Preferences
        </button>
      </section>

      <section className="settingsGrid">
        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Appearance</p>
              <h2 className="sectionTitle">Theme settings</h2>
            </div>
            <FiMoon className="panelIcon" />
          </div>

          <div className="settingsControlCard">
            <span>Portal theme</span>
            <strong>Choose your preferred interface theme</strong>
            <ThemeSwitcher />
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Notifications</p>
              <h2 className="sectionTitle">Alert preferences</h2>
            </div>
            <FiBell className="panelIcon" />
          </div>

          <div className="preferenceList">
            {preferenceGroups.map((item, index) => {
              const key = index === 0 ? "email" : index === 1 ? "sms" : "placement";

              return (
                <button
                  className="preferenceItem"
                  key={item.title}
                  type="button"
                  onClick={() => togglePreference(key)}
                >
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>
                  <i className={preferences[key] ? "enabled" : ""} />
                </button>
              );
            })}
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Security</p>
              <h2 className="sectionTitle">Change password</h2>
            </div>
            <FiLock className="panelIcon" />
          </div>

          <form className="settingsForm">
            <label>
              Current Password
              <input type="password" placeholder="Enter current password" />
            </label>
            <label>
              New Password
              <input type="password" placeholder="Enter new password" />
            </label>
            <label>
              Confirm Password
              <input type="password" placeholder="Confirm new password" />
            </label>

            <button className="primaryActionButton" type="button">
              <FiShield /> Update Password
            </button>
          </form>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Privacy</p>
              <h2 className="sectionTitle">Account preferences</h2>
            </div>
            <FiUser className="panelIcon" />
          </div>

          <div className="privacyStack">
            <div>
              <strong>Profile visibility</strong>
              <span>Visible to faculty, admin office, and academic mentor.</span>
            </div>
            <div>
              <strong>Document access</strong>
              <span>Receipts, transcripts, and certificates require session login.</span>
            </div>
            <div>
              <strong>Session security</strong>
              <span>Mock session timeout is enabled for safer local demo access.</span>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}

export default memo(StudentSettingsPage);