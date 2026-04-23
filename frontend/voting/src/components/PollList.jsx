import PollCard from "./PollCard";
import "./PollList.css";

export default function PollList({ polls, refresh }) {
  return (
    <div className="list-container">
      <h2 className="list-title">All Polls</h2>

      {polls.length === 0 ? (
        <p className="empty-text">No polls yet</p>
      ) : (
        polls.map((poll) => (
          <PollCard key={poll.id} poll={poll} refresh={refresh} />
        ))
      )}
    </div>
  );
}
