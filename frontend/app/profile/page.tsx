"use client";

import { useEffect, useState } from "react";
import api from "../services/api";

export default function Profile() {
  const fetchProfile = async () => {
    const token = localStorage.getItem("token");

    const res = await api.get("/auth/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setUser(res.data);
  };
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div>
      <h1>Profile</h1>

      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}
