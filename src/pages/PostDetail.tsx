import { useParams } from "react-router-dom";

const PostDetail = () => {
  const { postId } = useParams();

  return (
    <div className="mt-8 border bg-gray-100">
      <h1 className="text-2xl mb-2">Post Detail</h1>
      <p>
        Showing details for post ID: <span>{postId}</span>
      </p>
    </div>
  );
};

export default PostDetail;
