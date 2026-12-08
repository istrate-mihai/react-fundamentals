// src/01-jsx-props/Predict.jsx
export function Inbox({ count }) {
  return (
    <div>
      {count && <p>You have {count} messages</p>}
      {count > 0 ? <b> new</b> : <b> empty</b>}
    </div>
  );
}
