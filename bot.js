
const mineflayer = require('mineflayer');

function createBot() {
    const bot = mineflayer.createBot({
        host: 'cookiessmphun.falixsrv.me',
        port: 25565,
        username: 'KeepKeepAliveBot',
        version: '1.21.4'
    });

    bot.on('spawn', () => {
        console.log('✅ Bot belépett a szerverre.');
        move();
    });

    bot.on('end', () => {
        console.log('❌ Kapcsolat megszakadt. Újracsatlakozás 5 másodperc múlva...');
        setTimeout(createBot, 2000);
    });

    bot.on('error', err => {
        console.log('⚠️ Hiba történt:', err.message);
    });

    function move() {
        bot.setControlState('forward', true);
        bot.setControlState('right', true);
    }
}

createBot();
