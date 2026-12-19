import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`WELCOMEEEEEEEE<@${event.user}>TO MY CHANELLLLLLLLLLLLLLLLL`)
        }
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('your slack bot is running!');
})();

app.message(/^(miku|leek).*/, async ({ context, say }) => {
  // RegExp matches are inside of context.matches
  const greeting = context.matches[0];

  await say(`${greeting}, MIKUUUUUUUUUUUUUUUUUU`);
});

// The echo command simply echoes on command
app.command('/miku_test', async ({ command, ack, respond }) => {
  // Acknowledge command request
  await ack();

  await respond(`${command.text}`);
});