import { useMemo, useState } from "react";
import {
  CometChatConversations,
  CometChatMessageComposer,
  CometChatMessageHeader,
  CometChatMessageList,
} from "@cometchat/chat-uikit-react";
import { getConversationTarget } from "../cometchat/init";
import "./ChatScreen.css";

export default function ChatScreen() {
  const [activeConversation, setActiveConversation] = useState(null);

  const { user, group } = useMemo(() => {
    if (!activeConversation) {
      return { user: undefined, group: undefined };
    }
    return getConversationTarget(activeConversation);
  }, [activeConversation]);

  return (
    <div className="cometchat-app-shell">
      <aside className="cometchat-app-sidebar">
        <CometChatConversations
          activeConversation={activeConversation ?? undefined}
          onItemClick={setActiveConversation}
        />
      </aside>
      <main className="cometchat-app-main">
        {activeConversation ? (
          <>
            <CometChatMessageHeader user={user} group={group} />
            <div className="cometchat-app-messages">
              <CometChatMessageList user={user} group={group} />
            </div>
            <CometChatMessageComposer user={user} group={group} />
          </>
        ) : (
          <div className="cometchat-app-placeholder">
            <p>Select a conversation to start chatting.</p>
            <p className="cometchat-app-hint">
              Tip: open a second browser window logged in as{" "}
              <code>cometchat-uid-2</code> to message yourself.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
