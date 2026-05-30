import { CometChatUIKit, UIKitSettingsBuilder } from "@cometchat/chat-uikit-react";
import { CometChat } from "@cometchat/chat-sdk-javascript";
import {
  COMETCHAT_CONFIG,
  COMETCHAT_DEV_UID,
  hasCometChatCredentials,
} from "./config";

let initPromise = null;

export function initializeCometChat() {
  if (!hasCometChatCredentials()) {
    return Promise.reject(
      new Error(
        "Missing CometChat credentials. Copy .env.example to .env and set REACT_APP_COMETCHAT_* values."
      )
    );
  }

  if (initPromise) {
    return initPromise;
  }

  const settings = new UIKitSettingsBuilder()
    .setAppId(COMETCHAT_CONFIG.APP_ID)
    .setRegion(COMETCHAT_CONFIG.REGION)
    .setAuthKey(COMETCHAT_CONFIG.AUTH_KEY)
    .subscribePresenceForAllUsers()
    .build();

  initPromise = CometChatUIKit.init(settings)
    .then(() => CometChatUIKit.getLoggedinUser())
    .then((user) => {
      if (user) {
        return user;
      }
      return CometChatUIKit.login(COMETCHAT_DEV_UID);
    });

  return initPromise;
}

export function getConversationTarget(conversation) {
  const conversationWith = conversation.getConversationWith();
  if (conversation.getConversationType() === CometChat.RECEIVER_TYPE.USER) {
    return { user: conversationWith, group: undefined };
  }
  return { user: undefined, group: conversationWith };
}
