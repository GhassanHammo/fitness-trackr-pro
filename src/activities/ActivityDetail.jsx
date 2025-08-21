import { useParams } from "react-router";
import useQuery from "../api/useQuery";
//import { useQuery } from "../api/useQuery";

export default function ActivityDetail() {
  const { id } = useParams();
  const {
    data: activity,
   
    isLoading,
    error,
  } = useQuery(["/activities/" + id], `/activities/${id}`);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading activity.</div>;
  if (!activity) return <div>Activity not found.</div>;

  return (
    <div>
      <h2>{activity.name}</h2>
      <p>{activity.description}</p>
      <p>
        Created by:{" "}
        {activity.creatorName || activity.creator?.name || "Unknown"}
      </p>
    </div>
  );
}
