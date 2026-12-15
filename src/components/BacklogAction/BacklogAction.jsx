import { useEffect, useState } from "react";
import StatusMessage from "../StatusMessage/StatusMessage.jsx";
import { addToBacklog, getBacklog } from "../../helpers/backlog.js";
import Button from "../Button/Button.jsx";

function BacklogAction({ userId, game }) {
  const [items, setItems] = useState(null);
  const [checking, setChecking] = useState(true);
  const [checkError, setCheckError] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function checkBacklog() {
      setChecking(true);
      setCheckError(false);
      setItems(null);

      try {
        const data = await getBacklog(userId, controller.signal);
        if (controller.signal.aborted) return;
        setItems(data);
      } catch {
        if (controller.signal.aborted) return;
        console.error("Could not check backlog.");
        setCheckError(true);
      }

      if (!controller.signal.aborted) {
        setChecking(false);
      }
    }

    checkBacklog();

    return () => controller.abort();
  }, [userId]);

  const existingItem = items?.find((item) => item.rawgId === game.id);

  async function handleAdd() {
    setAdding(true);
    setAddError(false);

    try {
      const item = await addToBacklog(userId, game);
      setItems((current) => [...current, item]);
    } catch {
      console.error("Could not confirm backlog addition.");
      setAddError(true);
    }

    setAdding(false);
  }

  return (
    <div>
      <Button
        onClick={handleAdd}
        disabled={
          checking || !items || adding || Boolean(existingItem) || addError
        }
      >
        {checking
          ? "Checking your backlog..."
          : adding
            ? "Adding..."
            : existingItem
              ? `In your backlog (${existingItem.status})`
              : "Add to backlog"}
      </Button>

      {checkError && (
        <StatusMessage type="error">
          Could not check your backlog. Refresh page to try again.
        </StatusMessage>
      )}
      {addError && (
        <StatusMessage type="error">
          Could not confirm addition. Refresh page to check before trying again.
        </StatusMessage>
      )}
    </div>
  );
}

export default BacklogAction;
