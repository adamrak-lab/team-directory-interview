import React, { useState, useEffect, useMemo } from "react";
import { getUsers } from "./api";
import Header from "./components/Header";
import UserList from "./components/UserList";
import UserDetails from "./components/UserDetails";
import SessionTimer from "./components/SessionTimer";
import { ThemeContext } from "./ThemeContext";

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);
  const [favCount, setFavCount] = useState(0);
  const [theme, setTheme] = useState("light");
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((res) => {
        console.log("users", res);
        setData(res);
        setLoading(false);
      })
      .catch((e) => {
        setError(true);
        setErrorMsg(e.message);
      });
  }, []);

  useEffect(() => {
    let temp = data.filter((x) =>
      x.name.toLowerCase().includes(search.toLowerCase())
    );
    if (flag) temp = temp.filter((x) => x.role == "admin");
    setFiltered(temp);
  }, [data, search]);

  useEffect(() => {
    setFavCount(data.filter((u) => u.fav).length);
  }, [data]);

  const handle = (id) => {
    const user = data.find((u) => u.id == id);
    user.fav = !user.fav;
    setData([...data]);
  };

  const sortUsers = () => {
    data.sort((a, b) => (a.name > b.name ? 1 : -1));
    setData(data);
  };

  const Empty = () => <p className="empty">No users found 🤷</p>;

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={"app " + theme}>
        <Header count={filtered.length} />

        <div className="toolbar">
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <label>
            <input
              type="checkbox"
              checked={flag}
              onChange={() => setFlag(!flag)}
            />{" "}
            Admins only
          </label>
          <button onClick={sortUsers}>Sort A-Z</button>
          {favCount && <span className="fav-count">★ {favCount} favorites</span>}
        </div>

        {loading && <p>Loading users...</p>}
        {error && <p className="error">Error: {errorMsg}</p>}
        {!loading && filtered.length === 0 && <Empty />}

        <main className="layout">
          <UserList
            items={filtered}
            selected={selected}
            onSelect={(u) => setSelected({ ...u })}
            onFav={handle}
            theme={theme}
          />
          {selected && (
            <UserDetails user={selected} onClose={() => setSelected(null)} />
          )}
        </main>

        {/* <Footer /> */}
        {/* TODO: remove before release */}
        <SessionTimer />
      </div>
    </ThemeContext.Provider>
  );
}
