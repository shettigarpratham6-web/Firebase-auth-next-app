"use client";
import { useState } from "react";
import { auth, db } from "@/firebase/config";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Page() {
  const [user, setUser] = useState(null);
  const [isSignup, setIsSignup] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password } = form;

    try {
      const cred = isSignup
        ? await createUserWithEmailAndPassword(auth, email, password)
        : await signInWithEmailAndPassword(auth, email, password);

      if (isSignup)
        await setDoc(doc(db, "users", cred.user.uid), { name, email });

      setUser(cred.user);
      alert(isSignup ? "Account created!" : "Logged in!");
    } catch (err) {
      alert(err.message);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };


  if (user)
    return (
      <div style={{ textAlign: "center", marginTop: 60 }}>
        <h2>Welcome {form.name || user.email}</h2>
        <button onClick={logout}>Logout</button>
      </div>
    );


  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 300, margin: "80px auto", display: "grid", gap: 8 }}>
      <h2>{isSignup ? "Sign Up" : "Sign In"}</h2>

      {isSignup && (
        <input
          placeholder="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      )}
      <input
        placeholder="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        placeholder="Password"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        required
      />
      <button>{isSignup ? "Sign Up" : "Sign In"}</button>

      <p
        onClick={() => setIsSignup(!isSignup)}
        style={{ color: "blue", cursor: "pointer" }}
      >
        {isSignup ? "Already have an account? Sign in" : "Need an account? Sign up"}
      </p>
    </form>
  );
}