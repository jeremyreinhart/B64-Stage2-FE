import { useParams } from "react-router-dom";

const details = [
  { id: "1", text: "lorem ipsum 1" },
  { id: "2", text: "lorem ipsum 2" },
  { id: "3", text: "lorem ipsum 3" },
];

const PostDetail = () => {
  const { postId } = useParams();
  const detail = details.find((d) => d.id === postId);
  return (
    <div className="mt-8 border bg-gray-100">
      <h1 className="text-2xl mb-2">Post Detail</h1>
      {detail ? (
        <>
          <p>
            Showing details for post ID: <span>{postId}</span>
          </p>
          <p className="mt-2">{detail.text}</p>
        </>
      ) : (
        <p>Not found Details</p>
      )}
    </div>
  );
};

export default PostDetail;
