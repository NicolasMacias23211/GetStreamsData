"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;

const { TWITCH_CLIENT_ID, TWITCH_CLIENT_SECRET } = process.env;

if (!TWITCH_CLIENT_ID || !TWITCH_CLIENT_SECRET) {
    throw new Error("Faltan variables de entorno: TWITCH_CLIENT_ID o TWITCH_CLIENT_SECRET");
}

exports.config = {
    clientId: TWITCH_CLIENT_ID,
    clientSecret: TWITCH_CLIENT_SECRET,
};
