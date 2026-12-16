require("dotenv").config();

const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require("@whiskeysockets/baileys");

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("session");

  const sock = makeWASocket({ auth: state });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("group-participants.update", async (update) => {
    if (update.action === "add") {
      for (const user of update.participants) {
        await sock.sendMessage(update.id, {
          text: `👋 Welcome @${user.split("@")[0]} to the group!`,
          mentions: [user]
        });
      }
    }
  });

  console.log("DANI-MD Started");
}

startBot().catch(console.error);
