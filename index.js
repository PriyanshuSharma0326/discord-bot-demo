import 'dotenv/config';

import { Client, Events, GatewayIntentBits } from 'discord.js';

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ] 
});

client.on("messageCreate", (message) => {
    if(message.author.bot) return;

    // if(message.content.startsWith('create')) {
    //     const url = message.content.split(' ')[1];

    //     return (
    //         message.reply({
    //             content: `Generating short Id for ${url}`,
    //         })
    //     )
    // }

    message.reply({
        content: "Hello from Demo",
    });

    return;
});

client.on("interactionCreate", (interaction) => {
    switch(interaction.commandName) {
        case 'ping':
            interaction.reply('Ping');
            break;
        default:
            interaction.reply('Invalid command');
    }
    return;
});

client.login(process.env.DISCORD_TOKEN);
