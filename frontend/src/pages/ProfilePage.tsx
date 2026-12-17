import { useParams } from "react-router";
import { Avatar } from "../components/Avatar";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useToggleLike } from "../hooks/useToggleLike";
import "./ProfilePage.css";

export function ProfilePage() {
  // string | undefined : la route garantit le paramètre, TypeScript ne le sait pas.
  const { username = "" } = useParams();
  const { user: me } = useAuth();
  // Même query ["posts"] que le fil : un post créé depuis le fil est déjà dans le cache,
  // et son invalidation recharge aussi cette page. Pas de rechargement nécessaire.
  const { data: posts = [], isPending, error, refetch } = usePosts();
  const toggleLike = useToggleLike();
  const toggleFavorite = useToggleFavorite();

  // Le backend ne cherche un utilisateur que par id : on filtre les posts par auteur.
  const userPosts = posts.filter((p) => p.author.username.toLowerCase() === username.toLowerCase());
  const author = userPosts[0]?.author; // nom affiché et bio lus sur le premier post

  // Valeurs dérivées
  const postCount = userPosts.length;
  const likesReceived = userPosts.reduce((sum, p) => sum + p.likes, 0);

  return (
    <Layout header={<Header />}>
      {isPending ? (
        <p className="feed-status" role="status">
          Chargement…
        </p>
      ) : error ? (
        <div className="feed-status feed-status--error" role="alert">
          <p>Erreur : {error.message}</p>
          <button
            type="button"
            className="btn btn--outline btn--sm feed-status__retry"
            onClick={() => refetch()}
          >
            Réessayer
          </button>
        </div>
      ) : (
        <>
          <section className="profile-card" aria-label={`Profil de @${username}`}>
            {author && <Avatar user={author} size={72} />}
            <div className="profile-card__identity">
              {author && <h2 className="profile-card__name">{author.displayName}</h2>}
              <p className="profile-card__handle">@{author?.username ?? username}</p>
              {author?.bio && <p className="profile-card__bio">{author.bio}</p>}
            </div>
            <dl className="profile-card__stats">
              <div>
                <dt>Posts</dt>
                <dd>{postCount}</dd>
              </div>
              <div>
                <dt>Likes reçus</dt>
                <dd>{likesReceived}</dd>
              </div>
            </dl>
          </section>
          <Feed
            posts={userPosts}
            currentUserId={me?.id}
            onToggleLike={(postId) => toggleLike.mutate(postId)}
            onToggleFavorite={(postId) => toggleFavorite.mutate(postId)}
            emptyMessage={<p className="feed-empty__title">Aucun post pour l'instant</p>}
          />
        </>
      )}
    </Layout>
  );
}
