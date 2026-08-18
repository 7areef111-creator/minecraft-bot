const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'MR_bta34.aternos.me',
  port: 27823,
  username: 'SmartBot2'
});

bot.once('spawn', () => {
  console.log('✅ البوت التاني دخل السيرفر!');

  setInterval(() => {
    bot.clearControlStates();

    // يتحرك يمين أو شمال بشكل عشوائي
    if (Math.random() < 0.5) {
      bot.setControlState('left', true);
      console.log('⬅️ شمال');
    } else {
      bot.setControlState('right', true);
      console.log('➡️ يمين');
    }

    // احتمال ينط
    if (Math.random() < 0.4) {
      bot.setControlState('jump', true);

      setTimeout(() => {
        bot.setControlState('jump', false);
      }, 500);
    }

    // يوقف الحركة بعد ثانيتين
    setTimeout(() => {
      bot.clearControlStates();
    }, 2000);

  }, 4000);
});

bot.on('error', (err) => {
  console.log('❌ خطأ:', err.message);
});

bot.on('end', () => {
  console.log('🔴 البوت خرج من السيرفر');
});