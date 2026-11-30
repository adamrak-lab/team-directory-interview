import React, { useState, useEffect } from "react";
import { getUserDetails } from "../api";

export default function UserDetails({ user, onClose }) {
  const [name, setName] = useState(user.name);
  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getUserDetails(user.id).then((res) => {
      setDetails(res);
      setIsLoading(false);
    });
  }, [user.id]);

  return (
    <aside className="details">
      <span className="close" onClick={onClose}>
        ✕
      </span>
      <h2>
        {name} {user.fav ? "★" : ""}
      </h2>

      {isLoading && <p className="muted">Loading details...</p>}

      {details && (
        <>
          <div dangerouslySetInnerHTML={{ __html: details.bio }} />
          <div className="tags">
            {details.tags.map((t) => (
              <span key={Math.random()} className="tag">
                {t}
              </span>
            ))}
          </div>
          <p>Posts: {details.posts}</p>
          <p>
            Member for{" "}
            {Math.floor((Date.now() - new Date(details.joined)) / 86400000)} days
          </p>
        </>
      )}
    </aside>
  );
}
