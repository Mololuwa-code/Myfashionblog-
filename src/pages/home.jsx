import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

export default function Home() {
  return (
    <div>
      <h1 class="homebtn">Penny's Fashion Blog</h1>
      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <Link to={`/blog/${post.id}`}>Read more</Link>
          <hr />
        </div>
      ))}
    </div>
  );
}
