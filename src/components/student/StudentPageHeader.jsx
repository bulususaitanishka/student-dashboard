import React, { memo } from "react";

function StudentPageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="studentPageHeader">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>

      {actions ? <div className="studentPageActions">{actions}</div> : null}
    </div>
  );
}

export default memo(StudentPageHeader);