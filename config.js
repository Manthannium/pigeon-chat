export const SERVER_CONFIG = Object.freeze({
    SERVER_URL: process.env.SERVER_URL || "http://localhost:3000",
    PORT: process.env.PORT || 3000,
    LEAVE_GRACE_MS: 5000,           // 5 seconds
    MAX_HTTP_BUFFER_SIZE: 10_000,   // 10 KB
});

export const APP_CONFIG = Object.freeze({
    MAX_USERNAME_LENGTH: 20,            // username can be up to 20 characters long
    MAX_MESSAGE_LENGTH: 500,            // message can be up to 500 characters long
    MAX_MESSAGE_HISTORY: 100,           // stores last 100 messages in memory
    ROOM_TTL_MS: 60 * 60 * 1000,        // 1 hour
    LEAVE_GRACE_MS: 5000,               // 5 seconds
    ROOM_CLEANUP_MS: 5 * 60 * 1000,     // every 5 minutes
});

export const CLIENT_CONFIG = Object.freeze({
    CLIENT_DIR: "./client",
    CLIENT_ORIGINS: (process.env.CLIENT_ORIGIN || "http://localhost:3000")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
    SESSION_KEY: "pigeon-session",
    CLIENT_ID_KEY: "pigeon-client-id",
});
