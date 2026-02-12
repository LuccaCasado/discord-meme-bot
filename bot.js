require('dotenv').config()
const axios = require('axios'); 
 const { Client, GatewayIntentBits,  EmbedBuilder } = require ('discord.js')

const PREFIX = '!';
const memes = {
    geral: [
        'https://i.imgur.com/1.jpg',
        'https://i.imgur.com/2.jpg'

    ],
    
    dbd: [
        'https://i.imgur.com/dbd1.jpg',
        'https://i.imgur.com/dbd2.jpg'

    ],

    RL: [
        'https://i.imgur.com/rl1.jpg'
    ]
    

};

function memeAleatorio(categoria = 'geral') {

        if (!memes[categoria]) {
            return null;
        }

                const lista = memes[categoria];

                const indice = Math.floor(Math.random() * lista.length);

                return lista[indice];
            }



                function listarCategorias() {
                    return Object.keys(memes);
                }

            async function memeDoReddit(subreddit = 'memes'){

                try {

                    const url = `https://www.reddit.com/r/${subreddit}/hot.json?limit=50`;

                    const resposta = await axios.get(url);

                    const posts = resposta.data.data.children;

                    const filtrados = posts.filter(p =>
                        p.data.post_hint === 'image' &&
                        !p.data.over_18
                    );

                    if (filtrados.length === 0) return  null;

                    const aleatorio =
                    filtrados[Math.floor(Math.random() *filtrados.length)];

                    return aleatorio.data.url;

                } catch (erro) {
                    console.log('erro reddit: ', erro);
                    return null;
                }
            }

const client = new Client({
                intents: [
                    GatewayIntentBits.Guilds,
                    GatewayIntentBits.GuildMessages,
                    GatewayIntentBits.MessageContent
                ]
})

client.once('ready', () => {
    console.log('memeBoy Online😎')
})

setInterval(async () => {
    const meme = await memeDoReddit('memes');

    if (meme) {
        const embed = new EmbedBuilder()
        .setTitle("meme automático")
        .setImage(meme)
        .setColor(0xff0000);

        enviarNoCanalDeMemes(client, { embeds: [embed] });
    }
},1000 * 60 * 60);


client.login(process.env.TOKEN)

client.on('messageCreate', async (message) => {
    
    if (message.author.bot) return;

    if(!message.content.startsWith(PREFIX)) return;

    
    const configServidor = {
        canalMemes: "id-do-canal",
        intervalo:60,
        fontes: {
            reddit: ["memes, shitpostbr"],
            twitter:["memesbrasil"]
        }
    }
    const args = message.content
    .slice(PREFIX.length)
    .trim()
    .split(/ +/);

    const command = args.shift().toLowerCase();

    if (command === 'categorias') {
        const cats = listarCategorias();

        message.channel.send(
            'categorias disponíveis: ' + cats.join(', ')
   );

 }

    if (command === 'meme') {

        const categoria = args[0] || 'geral';
        
        const escolhido = memeAleatorio(categoria);
        
        if (!escolhido){
            return message.reply('Po mano essa categoria n existe nao, ctz que ta escrito certo?');
        }

        message.channel.send(escolhido);

    }

                if(command === 'salve'){
                    message.reply('eae mn');
                }

                if(command === 'teste'){
                    message.channel.send('to funfando sim ta de boa');
                }

                 if (command === 'reddit') {

                const sub = args[0] || 'memes';

                message.channel.send('buscando meme...');

                const meme = await memeDoReddit(sub);

                if (!meme) {

                    return message.reply('nao achei nada nesse sub mano');
                }

                const embed = new EmbedBuilder()
                .setTitle(`r/${sub}`)
                .setImage(meme)
                .setColor(0xff0000);

                message.channel.send({ embeds: [embed] });


            }



            })

          



