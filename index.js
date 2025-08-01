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
    if (message.author.bot) return; // Prevent reply loops

    // Only respond if message starts with a known command
    if (message.content.startsWith('create')) {
        const url = message.content.slice(6).trim(); // Use slice instead of split
        return message.reply(`Generated URL: ${url}`);
    }

    if (message.content.toLowerCase().includes('hello') || message.content.toLowerCase().includes('hi')) {
        const name = message.author.globalName || message.author.username;
        return message.reply(`Han ${name}! ab chup karo!`);
    }

    // Else do nothing
});

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isCommand()) return;

    const { commandName } = interaction;

    if (commandName === 'ping') {
        await interaction.reply('Pong!');
    }
});

client.login(process.env.DISCORD_TOKEN);
