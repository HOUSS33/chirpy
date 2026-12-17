import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";

// Bonus 3 : toute URL inconnue (route path="*").
export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <div className="feed-empty">
        <p className="feed-empty__title">Page introuvable</p>
        <p className="feed-empty__text">
          Cette adresse ne mène nulle part. <Link to="/feed">Retour au fil</Link>
        </p>
      </div>
    </Layout>
  );
}
