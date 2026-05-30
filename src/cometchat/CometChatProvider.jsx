import { useEffect, useState } from "react";
import { hasCometChatCredentials } from "./config";
import { initializeCometChat } from "./init";

export function CometChatProvider({ children }) {
  const [status, setStatus] = useState(
    hasCometChatCredentials() ? "loading" : "missing-credentials"
  );
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!hasCometChatCredentials()) {
      return;
    }

    let cancelled = false;

    initializeCometChat()
      .then(() => {
        if (!cancelled) {
          setStatus("ready");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err);
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "missing-credentials") {
    return (
      <div className="cometchat-setup-banner">
        <h1>CometChat credentials needed</h1>
        <p>
          Copy <code>.env.example</code> to <code>.env</code>, add your App ID,
          Region, and Auth Key from the{" "}
          <a
            href="https://app.cometchat.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CometChat dashboard
          </a>
          , then restart <code>npm start</code>.
        </p>
        <p>
          Or run <code>npx @cometchat/skills-cli auth signup</code> in this
          folder to create an app from the terminal.
        </p>
      </div>
    );
  }

  if (status === "loading") {
    return (
      <div className="cometchat-setup-banner">
        <p>Connecting to CometChat…</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="cometchat-setup-banner">
        <h1>CometChat setup failed</h1>
        <p>{error?.message || "Unknown error"}</p>
      </div>
    );
  }

  return children;
}
