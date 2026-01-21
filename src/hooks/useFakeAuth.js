import { useEffect, useState } from "react";

export const useFakeAuth = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const loginWithGoogle = () => {
    const fakeUser = {
      name: "Ramya",
      email: "ramya@gmail.com",
      photo: "https://i.pravatar.cc/150?img=47"
    };

    localStorage.setItem("user", JSON.stringify(fakeUser));
    setUser(fakeUser);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return { user, loginWithGoogle, logout };
};
