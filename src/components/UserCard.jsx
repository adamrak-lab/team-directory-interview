import React, { useState } from "react";

// Memoized so the list stays fast
const UserCard = React.memo(function UserCard({
  item,
  isSelected,
  onSelect,
  onFav,
  style,
  theme,
}) {
  const [note, setNote] = useState("");
  console.log("render card", item.name);

  return (
    <div
      className={"card" + (isSelected ? " selected" : "")}
      style={{ ...style, background: theme === "dark" ? "#2a2a2a" : "#fff" }}
      onClick={onSelect}
    >
      <img src={item.avatar} width="40" height="40" />
      <div className="card-body">
        <div className="name">
          {item.name} {item.role == "admin" && <span className="badge">admin</span>}
        </div>
        <div className="muted">{item.email}</div>
        <input
          className="note"
          placeholder="Private note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onClick={(e) => e.stopPropagation()}
        />
      </div>
      <span
        className="star"
        onClick={(e) => {
          e.stopPropagation();
          onFav();
        }}
      >
        {item.fav ? "★" : "☆"}
      </span>
    </div>
  );
});

export default UserCard;
