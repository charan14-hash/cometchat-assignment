export const COMETCHAT_CONFIG = {
  APP_ID: process.env.REACT_APP_COMETCHAT_APP_ID || "",
  REGION: process.env.REACT_APP_COMETCHAT_REGION || "",
  AUTH_KEY: process.env.REACT_APP_COMETCHAT_AUTH_KEY || "",
};

export const COMETCHAT_DEV_UID =
  process.env.REACT_APP_COMETCHAT_DEV_UID || "cometchat-uid-1";

export function hasCometChatCredentials() {
  return Boolean(
    COMETCHAT_CONFIG.APP_ID &&
      COMETCHAT_CONFIG.REGION &&
      COMETCHAT_CONFIG.AUTH_KEY
  );
}
