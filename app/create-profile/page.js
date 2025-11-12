"use client";

import { useState } from "react";
import { getAuth } from "firebase/auth";
import { app } from "../core/firebaseConfig"; // ✅ FIX
import { useRouter } from "next/navigation";

export default function CreateProfile() {
  const auth = getAuth(app); // ✅ FIX
  const user = auth.currentUser;
  const router = useRouter();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    alert(`Profile saved for ${name}`);
    router.push("/dashboard");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Create Your Profile</h1>
      <form onSubmit={handleSave} style={styles.form}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
          required
        />
        <textarea
          placeholder="Short Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>
          Save Profile
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "80px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    fontFamily: "sans-serif",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minHeight: "80px",
  },
  button: {
    backgroundColor: "#22c55e",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
};
