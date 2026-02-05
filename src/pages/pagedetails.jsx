import { useParams, useNavigate } from 'react-router-dom';
import { posts } from '../data/posts';

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === id);

  if (!post) return <p>Post not found</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: 'auto' }}>
      <img
        src={post.image}
        alt={post.title}
        style={{ width: '100%', borderRadius: '8px' }}
      />
      <h2>{post.title}</h2>
      <p>{post.content}</p>

      <button onClick={() => navigate(-1)}>Go Back</button>
      <button onClick={() => navigate('/')}>Home</button>
    </div>
  );
}
