"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAccessToken = getAccessToken;
exports.getStreams = getStreams;
const config_1 = require("./config");
let accessToken = null;
async function getAccessToken() {
    if (accessToken)
        return accessToken;
    const url = `https://id.twitch.tv/oauth2/token?client_id=${config_1.config.clientId}&client_secret=${config_1.config.clientSecret}&grant_type=client_credentials`;
    const res = await fetch(url, { method: "POST" });
    const data = (await res.json());
    if (!res.ok) {
        throw new Error(`❌ Error al obtener token: ${JSON.stringify(data)}`);
    }
    accessToken = data.access_token;
    return accessToken;
}
async function getStreams(limit = 10) {
    const token = await getAccessToken();
    const res = await fetch(`https://api.twitch.tv/helix/streams?first=${limit}`, {
        headers: {
            "Client-Id": config_1.config.clientId,
            Authorization: `Bearer ${token}`,
        },
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(`Error al obtener streams: ${JSON.stringify(data)}`);
    }
    return data;
}
