import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
});

client.on('messageCreate', (message) => {
    // 🛑 Prevent bot from replying to itself or other bots
    if (message.author.bot) return;

    const name = message.author.globalName || message.author.username;
    message.reply(`Han ${name}! Kuch baat toh hai yll`);
});

client.login(process.env.DISCORD_TOKEN);
