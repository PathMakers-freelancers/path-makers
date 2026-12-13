import React from 'react';
import './AnnouncementBar.css';

const SHORT_NOTICE =
  'NOTICE: PathMakers was an independent freelance technology collaboration initiated during our academic years. It was not incorporated as a registered company or legal business entity.';

const AnnouncementBar = () => {
  return (
    <aside
      className="announcement-bar"
      role="region"
      aria-label="Historical Collaboration Notice"
    >
      <div className="announcement-viewport">
        <div className="announcement-track">
          <div className="announcement-group">
            <span className="announcement-item">
              <span className="announcement-dot" aria-hidden="true" />
              <span className="announcement-text">{SHORT_NOTICE}</span>
            </span>
            <span className="announcement-item" aria-hidden="true">
              <span className="announcement-dot" />
              <span className="announcement-text">{SHORT_NOTICE}</span>
            </span>
          </div>
          <div className="announcement-group announcement-group--duplicate" aria-hidden="true">
            <span className="announcement-item">
              <span className="announcement-dot" />
              <span className="announcement-text">{SHORT_NOTICE}</span>
            </span>
            <span className="announcement-item">
              <span className="announcement-dot" />
              <span className="announcement-text">{SHORT_NOTICE}</span>
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AnnouncementBar;
