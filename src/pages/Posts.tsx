import { Link, Outlet } from "react-router-dom";

const posts = [
  { id: 1, title: "First Post" },
  { id: 2, title: "Second Post" },
  { id: 3, title: "Third Post" },
];

const Post = () => {
  return (
    <div className="flex flex-col h-screen items-center justify-center">
      <h1 className="text-4xl mb-4 font-bold">Posts Page</h1>
      <ul className="mb-4">
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={post.id.toString()} className="text-blue-500 underline">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
      <Outlet />
    </div>
  );
};

export default Post;
