export default function TrackRow({ lablel, progress, color, isMe }: any) {
  return (
    <div>
      <div>
        <span>{lablel}</span>
        <span>{progress}%</span>
      </div>
      <div>
        <div style={{ width: `%{progress}%` }} />
      </div>
    </div>
  );
}
