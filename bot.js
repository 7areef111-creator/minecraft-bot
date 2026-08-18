const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'MR_bta34.aternos.me',
  port: 27823,
  username: 'SmartBot'
  // version: '1.21.11'
});

let moving = false;

bot.once('spawn', () => {
  console.log('✅ البوت دخل السيرفر!');

  smartMovement();
});

function smartMovement() {
  if (!bot.entity) return;

  // اتجاه عشوائي
  const directions = ['left', 'right', 'forward', 'back'];
  const direction =
    directions[Math.floor(Math.random() * directions.length)];

  // مدة الحركة من 1 إلى 4 ثواني
  const duration = 1000 + Math.random() * 3000;

  console.log(`🚶 البوت يتحرك: ${direction}`);

  bot.clearControlStates();

  if (direction === 'left') {
    bot.setControlState('left', true);
  }

  if (direction === 'right') {
    bot.setControlState('right', true);
  }

  if (direction === 'forward') {
    bot.setControlState('forward', true);
  }

  if (direction === 'back') {
    bot.setControlState('back', true);
  }

  // احتمال القفز
  if (Math.random() < 0.35) {
    bot.setControlState('jump', true);

    setTimeout(() => {
      bot.setControlState('jump', false);
    }, 500);
  }

  // إيقاف الحركة بعد المدة
  setTimeout(() => {
    bot.clearControlStates();

    // تغيير الاتجاه بعد توقف قصير
    setTimeout(smartMovement, 500);
  }, duration);
}

// لو البوت وقع أو مات
bot.on('death', () => {
  console.log('💀 البوت مات، هيحاول يتحرك بعد الرجوع...');
  bot.clearControlStates();
});

// رسائل الشات
bot.on('chat', (username, message) => {
  if (username === bot.username) return;

  console.log(`${username}: ${message}`);
});

// الأخطاء
bot.on('error', (err) => {
  console.log('❌ Error:', err.message);
});

// لو فصل
bot.on('end', () => {
  console.log('🔴 البوت خرج من السيرفر.');
});