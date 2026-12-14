import { useState } from "react";

export default function ProfilePhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="profile-visual">
      <span className="code-bracket bracket-left" aria-hidden="true">&lt;</span>
      <span className="code-bracket bracket-right" aria-hidden="true">/&gt;</span>
      <div className="profile-frame">
        <div className="profile-ring profile-ring-one" />
        <div className="profile-ring profile-ring-two" />
        <div className="profile-photo">
          {failed ? (
            <span className="profile-fallback" role="img" aria-label="Inisial Yusuf Fadheel Syahriansyah">YF</span>
          ) : (
            <img
              src="/assets/profile.jpg"
              alt="Yusuf Fadheel Syahriansyah"
              loading="eager"
              onError={() => setFailed(true)}
            />
          )}
        </div>
      </div>
      <div className="location-label"><span /> Pekalongan, Central Java</div>
    </div>
  );
}
