import { useContext, useEffect, useRef, useState } from "react";
import GameCard from "../../components/GameCard/GameCard.jsx";
import StatusMessage from "../../components/StatusMessage/StatusMessage.jsx";
import { STATUSES } from "../../constants/statuses.js";
import { AuthContext } from "../../context/AuthContext.jsx";
import {
  getBacklog,
  removeFromBacklog,
  updateBacklogStatus,
} from "../../helpers/backlog.js";
import Button from "../../components/Button/Button.jsx";
import "./Dashboard.css";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [pendingIds, setPendingIds] = useState([]);
  const [actionErrors, setActionErrors] = useState({});
  const pendingRef = useRef(new Set());

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBacklog() {
      setLoading(true);
      setLoadError(false);
      setItems([]);

      try {
        const data = await getBacklog(user.userId, controller.signal);
        if (controller.signal.aborted) return;
        setItems(data);
      } catch {
        if (controller.signal.aborted) return;
        console.error("Could not load backlog.");
        setLoadError(true);
      }

      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }

    fetchBacklog();

    return () => controller.abort();
  }, [user.userId]);

  function startAction(itemId) {
    if (pendingRef.current.has(itemId) || actionErrors[itemId]) {
      return false;
    }

    pendingRef.current.add(itemId);
    setPendingIds((current) => [...current, itemId]);
    return true;
  }

  function finishAction(itemId) {
    pendingRef.current.delete(itemId);
    setPendingIds((current) => current.filter((id) => id !== itemId));
  }

  async function handleStatusChange(itemId, status) {
    if (!startAction(itemId)) return;

    try {
      await updateBacklogStatus(itemId, status);
      setItems((current) =>
        current.map((item) =>
          item.id === itemId ? { ...item, status } : item,
        ),
      );
    } catch {
      console.error("Could not confirm status change.");
      setActionErrors((current) => ({
        ...current,
        [itemId]: "Could not confirm status change. Refresh page to check.",
      }));
    }

    finishAction(itemId);
  }

  async function handleRemove(itemId) {
    if (!startAction(itemId)) return;

    try {
      await removeFromBacklog(itemId);
      setItems((current) => current.filter((item) => item.id !== itemId));
    } catch {
      console.error("Could not confirm removal.");
      setActionErrors((current) => ({
        ...current,
        [itemId]: "Could not confirm removal. Refresh page to check.",
      }));
    }

    finishAction(itemId);
  }

  return (
    <>
      <h1>My games backlog</h1>
      <p>Logged in as {user.email}</p>

      {loading && <StatusMessage>Loading your backlog...</StatusMessage>}
      {loadError && (
        <StatusMessage type="error">
          Could not load your backlog. Refresh page to try again.
        </StatusMessage>
      )}
      {!loading && !loadError && items.length === 0 && (
        <p>Your backlog is empty.</p>
      )}

      {!loading && !loadError && items.length > 0 && (
        <section className="dashboard__list">
          <h2 className="dashboard__list-title">Your games</h2>

          {items.map((item) => {
            const pending = pendingIds.includes(item.id);
            const actionError = actionErrors[item.id];
            const selectId = `status-${item.id}`;

            return (
              <GameCard
                key={item.id}
                id={item.rawgId}
                title={item.title}
                image={item.imageUrl}
              >
                <label htmlFor={selectId}>Status</label>
                <select
                  id={selectId}
                  value={item.status}
                  onChange={(event) =>
                    handleStatusChange(item.id, event.target.value)
                  }
                  disabled={pending || Boolean(actionError)}
                >
                  {!STATUSES.includes(item.status) && (
                    <option value={item.status}>{item.status}</option>
                  )}
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <Button
                  onClick={() => handleRemove(item.id)}
                  disabled={pending || Boolean(actionError)}
                >
                  Remove
                </Button>

                {pending && <StatusMessage>Saving change...</StatusMessage>}
                {actionError && (
                  <StatusMessage type="error">{actionError}</StatusMessage>
                )}
              </GameCard>
            );
          })}
        </section>
      )}
    </>
  );
}

export default Dashboard;
