interface PostImageProps {
  src: string;
  alt: string;
}

// Ajouté à côté de PostBody plutôt que de remplir PostBody de conditions :
// la complexité monte en composant, pas en éditant.
export function PostImage({ src, alt }: PostImageProps) {
  return (
    <figure className="post-card__media">
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}
