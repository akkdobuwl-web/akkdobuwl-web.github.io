const button = document.querySelector('#actionButton');
const message = document.querySelector('#message');

const messages = [
  'เยี่ยมมาก! เว็บไซต์ของคุณทำงานแล้ว',
  'JavaScript เชื่อมต่อสำเร็จ',
  'ยินดีต้อนรับสู่โลกแห่งการเขียนเว็บ',
];

let messageIndex = 0;

button.addEventListener('click', () => {
  message.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  button.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(0.94)' }, { transform: 'scale(1)' }],
    { duration: 260, easing: 'ease-out' }
  );
});
