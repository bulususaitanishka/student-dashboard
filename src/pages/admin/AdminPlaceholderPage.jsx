import React from "react";
import { FiClock, FiDownload, FiPrinter } from "react-icons/fi";

function AdminPlaceholderPage({ title, eyebrow, description }) {
  return (
    <section className="adminContentPage">
      <div className="contentPageHeader">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <div className="contentPageActions">
          <button className="secondaryButton" type="button">
            <FiPrinter />
            Print
          </button>

          <button className="primaryButton" type="button">
            <FiDownload />
            Export
          </button>
        </div>
      </div>

      <section className="placeholderModule">
        <div className="authIcon">
          <FiClock />
        </div>

        <div>
          <span className="eyebrow">Module Ready</span>
          <h2>{title} module workspace</h2>
          <p>
            This ERP module route is connected to the protected admin shell.
            Detailed forms, tables, charts, reports, and workflows will plug into
            this page using the same reusable architecture.
          </p>
        </div>
      </section>
    </section>
  );
}

export default AdminPlaceholderPage;