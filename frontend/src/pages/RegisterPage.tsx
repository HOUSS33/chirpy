import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { z } from "zod";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { RegisterSchema } from "../schemas/auth";
import type { RegisterErrors, RegisterInput } from "../schemas/auth";
import "./AuthPage.css";

const EMPTY: RegisterInput = { username: "", displayName: "", password: "" };

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Un seul état pour les trois champs : l'objet validé tel quel par Zod.
  const [values, setValues] = useState<RegisterInput>(EMPTY);
  const [fieldErrors, setFieldErrors] = useState<RegisterErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function update(field: keyof RegisterInput, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: undefined })); // le champ est en cours de correction
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const res = RegisterSchema.safeParse(values);
    if (!res.success) {
      // Une erreur par champ : la première de chaque liste.
      const { fieldErrors: all } = z.flattenError(res.error);
      setFieldErrors({
        username: all.username?.[0],
        displayName: all.displayName?.[0],
        password: all.password?.[0],
      });
      return;
    }

    setPending(true);
    try {
      const { username, password, displayName } = res.data; // valeurs nettoyées (.trim())
      await register(username, password, displayName);
      navigate("/feed", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur"); // ex. 409 « déjà pris »
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-card" aria-labelledby="register-title">
        <h2 id="register-title" className="auth-card__title">
          Créer un compte
        </h2>
        <form className="auth-card__form" onSubmit={handleSubmit} noValidate>
          <Field
            id="register-username"
            label="Identifiant"
            hint="3 à 20 caractères : lettres, chiffres et _"
            error={fieldErrors.username}
          >
            <input
              id="register-username"
              className="auth-card__input"
              value={values.username}
              onChange={(e) => update("username", e.target.value)}
              autoComplete="username"
              aria-invalid={fieldErrors.username !== undefined}
              aria-describedby={fieldErrors.username ? "register-username-error" : "register-username-hint"}
            />
          </Field>
          <Field id="register-displayName" label="Nom affiché" error={fieldErrors.displayName}>
            <input
              id="register-displayName"
              className="auth-card__input"
              value={values.displayName}
              onChange={(e) => update("displayName", e.target.value)}
              autoComplete="name"
              aria-invalid={fieldErrors.displayName !== undefined}
              aria-describedby={fieldErrors.displayName ? "register-displayName-error" : undefined}
            />
          </Field>
          <Field
            id="register-password"
            label="Mot de passe"
            hint="Au moins 6 caractères"
            error={fieldErrors.password}
          >
            <input
              id="register-password"
              type="password"
              className="auth-card__input"
              value={values.password}
              onChange={(e) => update("password", e.target.value)}
              autoComplete="new-password"
              aria-invalid={fieldErrors.password !== undefined}
              aria-describedby={fieldErrors.password ? "register-password-error" : "register-password-hint"}
            />
          </Field>
          {serverError && (
            <p className="auth-card__error" role="alert">
              {serverError}
            </p>
          )}
          <button type="submit" className="btn btn--primary" disabled={pending}>
            {pending ? "Création…" : "Créer mon compte"}
          </button>
        </form>
        <p className="auth-card__switch">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}
