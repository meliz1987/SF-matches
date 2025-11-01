import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import DayRow from "../components/DayRow";
import AuthForm from "../components/AuthForm";

import { db, auth } from "./firebaseConfig";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";

const App = () => {
  const startDate = new Date("2025-11-01");
  const endDate = new Date("2026-01-02");
  const totalDays =
    Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

  const generateDays = () => {
    const days = [];
    for (let i = 0; i < totalDays; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push({
        id: i,
        date: date.toISOString().slice(0, 10),
        target: 5,
        played: 0,
        done: false,
      });
    }
    return days;
  };

  const [user, setUser] = useState(null);
  const [days, setDays] = useState(generateDays());
  const [loading, setLoading] = useState(true);

  // Detecta si hay usuario logueado
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        loadFromFirebase(currentUser.uid);
      } else {
        setUser(null);
        setDays(generateDays()); // Limpia progreso al cerrar sesión
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const loadFromFirebase = async (uid) => {
    try {
      const docRef = doc(db, "matches", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setDays(docSnap.data().days);
      }
    } catch (error) {
      console.error("Error al cargar datos:", error);
    }
  };

  const saveToFirebase = async (uid, updatedDays) => {
    try {
      await setDoc(doc(db, "matches", uid), { days: updatedDays });
    } catch (error) {
      console.error("Error al guardar datos:", error);
    }
  };

  const handlePlayedChange = (id, played) => {
    setDays((prev) => {
      const updated = [...prev];
      const current = updated[id];
      let extra = 0;
      if (played > current.target) extra = played - current.target;

      current.played = played;
      current.done = played >= current.target;

      if (extra > 0 && id + 1 < updated.length) {
        updated[id + 1].played += extra;
      }

      if (user) saveToFirebase(user.uid, updated);
      return updated;
    });
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setDays(generateDays()); // Limpia datos locales también
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  if (loading)
    return <div className="container mt-5 text-center">Cargando...</div>;

  if (!user) {
    return (
      <div className="container mt-5">
        <AuthForm onLogin={setUser} />
      </div>
    );
  }

  const totalMatches = days.reduce((acc, d) => acc + d.played, 0);
  const progressPercent = Math.min((totalMatches / 300) * 100, 100);

  return (
    <div className="container mt-4">
      {/* Header con logout */}
      <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded shadow-sm">
        <h4 className="mb-0">🎮 Street Fighter Tracker</h4>
        <div className="d-flex align-items-center gap-3">
          <span className="text-secondary small">
            {user.email}
          </span>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {/*Barra de progreso */}
      <div className="progress mb-3" style={{ height: "20px" }}>
        <div
          className="progress-bar bg-success"
          style={{ width: `${progressPercent}%` }}
        >
          {Math.round(progressPercent)}%
        </div>
      </div>

      {/* Días */}
      {days.map((day) => (
        <DayRow key={day.id} day={day} onPlayedChange={handlePlayedChange} />
      ))}
    </div>
  );
};

export default App;
