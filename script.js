alert('Check your volume before clicking!');

let clicked = false;

function getNewObject() {

  // получаем id для нового элемента, который будем добавлять на экран
  let newId = '' + new Date().getTime();

  // получаем ширину и высоту экрана
  let viewportWidth = window.innerWidth;
  let viewportHeight = window.innerHeight;

  // получаем рандомные координаты для нового элемента
  let randTop = Math.floor(Math.random() * (viewportHeight - 100));
  let randLeft = Math.floor(Math.random() * (viewportWidth - 100));

  // создаем новый элемент и присваиваем ему новый id, теперь обращаемся к нему по id
  const newObject = document.createElement('div');
  newObject.id = newId;
  document.body.appendChild(newObject);

  // создаем картинку, и запихиваем ее в созданный div
  const img = document.createElement('img');
  img.src = "img/cat1.jpg";
  img.style = 'position: absolute; height: 196%; width: 196%; top: -42%; left: -72%; object-fit: cover;';
  newObject.appendChild(img);

  // конфигурируем атрибуты нового элемента
  document.getElementById(newId).className = 'new-img-main';
  document.getElementById(newId).style = 'position: absolute; z-index: 1;';
  document.getElementById(newId).style.top = '' + randTop + 'px';
  document.getElementById(newId).style.left = '' + randLeft + 'px';

  document.getElementById(newId).rota

  // рандомим размеры нового элемента
  let newElRandSize = Math.floor((Math.random() * 80) + 30);

  document.getElementById(newId).style.width = '' + newElRandSize + 'px';
  document.getElementById(newId).style.height = '' + newElRandSize + 'px';
  document.getElementById(newId).style.border.radius = '' + (newElRandSize/2) + 'px';

  document.getElementById(newId).addEventListener('mouseenter', function() {
    document.getElementById(newId).style.width = '' + (newElRandSize*2) + 'px';
    document.getElementById(newId).style.height = '' + (newElRandSize*2) + 'px';
    document.getElementById(newId).style.border.radius = '' + newElRandSize + 'px';
  });
  document.getElementById(newId).addEventListener('mouseleave', function() {
    document.getElementById(newId).style.width = '' + newElRandSize + 'px';
    document.getElementById(newId).style.height = '' + newElRandSize + 'px';
    document.getElementById(newId).style.border.radius = '' + (newElRandSize/2) + 'px';
  });

  // ротэйтим новый элемент овер тайм
  let deg = 0;
  setInterval(function() {
    if (deg > 360) {
      deg = 0;
    }
    deg += 10;
    document.getElementById(newId).style.transform = `rotate(${deg}deg)`;
  }, 40);

  clicked = true;

}

const clickButton = document.getElementById('object');
clickButton.onclick = getNewObject;

// рандомим звуки по клику 
let getNum = 0;

clickButton.addEventListener("click", function () {
  getNum = Math.floor(Math.random() * 4) + 1;
  console.log(getNum);
  switch(getNum) {
    case 1:
      document.getElementById('sound1').play();
      break;
    case 2:
      document.getElementById('sound2').play();
      break;
    case 3:
      document.getElementById('sound3').play();
      break;
    case 4:
      document.getElementById('sound4').play();
      break;
  }
});

let changeDeg = 220;
setInterval(function() {
  if (clicked === true) {
    if (changeDeg > 360) {
      
    }
    changeDeg += 10;
    document.body.style.background = `linear-gradient(${changeDeg}deg, #eb92be, #ddf123, #63faed)`;
  }
}, 40);