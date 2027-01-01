import { useState } from "react";

export default function Profile() {
  const [name, setName] = useState(
    localStorage.getItem("lifeos_name") || "Utilisateur"
  );

  const [email, setEmail] = useState(
    localStorage.getItem("lifeos_email") || ""
  );

  const [saved, setSaved] = useState(false);

  function saveProfile() {
    localStorage.setItem("lifeos_name", name);
    localStorage.setItem("lifeos_email", email);
    setSaved(true);

    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">PERSONAL SPACE</span>
          <h1>Mon profil</h1>
          <p>Gère tes informations personnelles et ton espace Life OS.</p>
        </div>
      </div>

      <section className="panel profile-panel">
        <div className="profile-avatar">
          {name.trim().charAt(0).toUpperCase() || "U"}
        </div>

        <h2>{name || "Utilisateur"}</h2>
        <p className="muted">Compte personnel Life OS</p>

        <div className="form-group">
          <label htmlFor="profile-name">Nom d'utilisateur</label>
          <input
            id="profile-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ton nom"
          />
        </div>

        <div className="form-group">
          <label htmlFor="profile-email">Adresse e-mail</label>
          <input
            id="profile-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="exemple@email.com"
          />
        </div>

        <button className="primary-button" onClick={saveProfile}>
          Enregistrer les modifications
        </button>

        {saved && (
          <p className="success-message">
            Profil enregistré avec succès.
          </p>
        )}
      </section>

      <section className="panel">
        <span className="eyebrow">APPLICATION</span>
        <h2>Life OS</h2>
        <p className="muted">
          Ton espace personnel pour organiser tes activités,
          suivre tes objectifs et gérer ton quotidien.
        </p>
        <div className="profile-info">
          <span>Version</span>
          <strong>1.0.0</strong>
        </div>
        <div className="profile-info">
          <span>Stockage actuel</span>
          <strong>Local</strong>
        </div>
      </section>
    </div>
  );
}
