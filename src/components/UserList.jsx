import React from "react";
import UserCard from "./UserCard";

export default function UserList(props) {
  return (
    <div className="list">
      {props.items.map((item, i) => (
        <UserCard
          key={i}
          item={item}
          isSelected={props.selected && props.selected.id === item.id}
          onSelect={() => props.onSelect(item)}
          onFav={() => props.onFav(item.id)}
          style={{ marginBottom: 8 }}
          theme={props.theme}
        />
      ))}
    </div>
  );
}
