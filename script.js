(function () {
  "use strict";

  const scenes = [...document.querySelectorAll(".scene")];
  const navDots = [...document.querySelectorAll(".nav-dot")];
  const replayButton = document.getElementById("replayButton");
  let currentScene = 0;
  let transitioning = false;

  function goToScene(index) {
    if (index === currentScene || transitioning || index < 0 || index >= scenes.length) return;
    transitioning = true;
    const oldScene = scenes[currentScene];
    oldScene.classList.remove("active");
    oldScene.classList.add("leaving");
    window.setTimeout(() => {
      oldScene.classList.remove("leaving");
      currentScene = index;
      scenes[index].classList.add("active");
      navDots.forEach((dot, i) => dot.classList.toggle("active", i === index));
      replayButton.classList.toggle("visible", index === scenes.length - 1);
      if (index === 7) startHeart();
      transitioning = false;
    }, 650);
  }

  navDots.forEach(dot => dot.addEventListener("click", () => goToScene(Number(dot.dataset.target))));
  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => goToScene(Number(button.dataset.next)));
  });

  replayButton.addEventListener("click", () => {
    document.querySelectorAll(".scene").forEach(scene => scene.classList.remove("active", "leaving"));
    document.querySelectorAll(".book").forEach(book => book.classList.remove("open"));
    document.getElementById("chapterCards").classList.remove("visible");
    document.getElementById("wishResult").classList.remove("visible");
    document.getElementById("wishAfterglow").classList.remove("visible");
    document.querySelectorAll(".candle").forEach(candle => candle.classList.remove("out"));
    document.getElementById("wishButton").disabled = false;
    document.getElementById("postcard").classList.remove("flipped");
    replayButton.classList.remove("visible");
    currentScene = 0;
    scenes[0].classList.add("active");
    navDots.forEach((dot, i) => dot.classList.toggle("active", i === 0));
  });

  // Scene 1
  const envelope = document.getElementById("envelope");
  const unlockButton = document.getElementById("unlockButton");
  function unlock() {
    if (envelope.classList.contains("opening")) return;
    envelope.classList.add("opening");
    unlockButton.disabled = true;
    unlockButton.querySelector("span").textContent = "Opening...";
    window.setTimeout(() => goToScene(1), 1200);
  }
  envelope.addEventListener("click", unlock);
  unlockButton.addEventListener("click", unlock);

  // Scene 2
  function releaseConfetti(amount = 90) {
    for (let i = 0; i < amount; i++) {
      const piece = document.createElement("i");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.top = "-10px";
      piece.style.background = ["#d9bb82","#dcb1c3","#9dbbd0","#b9a4d8","#fffaf0"][i % 5];
      piece.style.transform = "rotate(" + Math.random() * 180 + "deg)";
      piece.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
      piece.style.animationDuration = (3 + Math.random() * 3) + "s";
      piece.style.animationDelay = (Math.random() * 1.2) + "s";
      document.body.appendChild(piece);
      window.setTimeout(() => piece.remove(), 7000);
    }
  }
  const universeObserver = new MutationObserver(() => {
    if (scenes[1].classList.contains("active")) releaseConfetti();
  });
  universeObserver.observe(scenes[1], { attributes:true, attributeFilter:["class"] });

  // Scene 3
  const book = document.getElementById("book");
  book.addEventListener("click", () => {
    book.classList.toggle("open");
    book.setAttribute("aria-expanded", book.classList.contains("open"));
    if (book.classList.contains("open")) {
      window.setTimeout(() => document.getElementById("chapterCards").classList.add("visible"), 1050);
    }
  });

  // Scene 5
  const wishes = [
    "May this year surprise you with a joy you never saw coming.",
    "May your laugh stay your favorite sound.",
    "May ordinary Tuesdays become unexpectedly wonderful.",
    "May you collect stories so good you almost don't believe they're yours.",
    "May every brave little step lead somewhere beautiful.",
    "May your kindness return to you in the loveliest ways.",
    "May you always find the playlist for the moment.",
    "May someone save you the last piece of cake.",
    "May your dreams grow bigger than your worries.",
    "May you find happiness hiding in the smallest details.",
    "May today feel as special as you make other people's days feel.",
    "May this chapter be brave, bright, and entirely your own."
  ];
  let wishIndex = -1;
  const wishMachine = document.getElementById("wishMachine");
  const wishText = document.getElementById("wishText");
  const wishResult = document.getElementById("wishResult");
  wishMachine.addEventListener("click", () => {
    let next;
    do { next = Math.floor(Math.random() * wishes.length); } while (next === wishIndex && wishes.length > 1);
    wishIndex = next;
    wishResult.classList.remove("visible");
    window.setTimeout(() => {
      wishText.textContent = wishes[next];
      wishResult.classList.add("visible");
      document.querySelector(".joy-next").classList.add("visible");
      releaseSparkles(wishMachine, 18);
    }, 220);
  });

  function releaseSparkles(source, amount) {
    const rect = source.getBoundingClientRect();
    for (let i = 0; i < amount; i++) {
      const spark = document.createElement("i");
      spark.className = "click-spark";
      spark.textContent = i % 3 === 0 ? "✦" : "•";
      spark.style.left = (rect.left + rect.width / 2) + "px";
      spark.style.top = (rect.top + rect.height / 2) + "px";
      const angle = (Math.PI * 2 * i) / amount;
      const distance = 35 + Math.random() * 70;
      spark.style.setProperty("--sx", Math.cos(angle) * distance + "px");
      spark.style.setProperty("--sy", Math.sin(angle) * distance + "px");
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 1100);
    }
  }

  // Scene 6
  const candles = document.getElementById("candles");
  for (let i = 0; i < 15; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const candle = document.createElement("span");
    candle.className = "candle";
    candle.style.left = (38 + col * 49 + (row % 2 ? 8 : 0)) + "px";
    candle.style.bottom = (row * 11) + "px";
    candle.innerHTML = '<span class="flame"></span>';
    candles.appendChild(candle);
  }
  document.getElementById("wishButton").addEventListener("click", function () {
    if (this.disabled) return;
    this.disabled = true;
    [...candles.querySelectorAll(".candle")].forEach((candle, i) => {
      window.setTimeout(() => {
        candle.classList.add("out");
        if (i === 14) {
          document.getElementById("wishAfterglow").classList.add("visible");
          releaseSparkles(document.querySelector(".cake"), 40);
        }
      }, i * 55);
    });
  });

  // Scene 7
  document.getElementById("postcard").addEventListener("click", function () {
    this.classList.toggle("flipped");
    this.setAttribute("aria-pressed", this.classList.contains("flipped"));
  });

  // Starfield
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px";
    canvas.style.height = innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({length:Math.min(150,Math.floor(innerWidth * innerHeight / 9000))}, () => ({
      x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.1+.2,
      a:Math.random()*.7+.15,speed:Math.random()*.012+.003
    }));
  }
  function drawStars(time) {
    ctx.clearRect(0,0,innerWidth,innerHeight);
    stars.forEach((star,i) => {
      const alpha = star.a + Math.sin(time*star.speed+i)*.18;
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,248,224," + Math.max(.05,alpha) + ")";
      ctx.arc(star.x,star.y,star.r,0,Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  requestAnimationFrame(drawStars);

  // Final heart
  let heartRunning = false;
  function startHeart() {
    if (heartRunning) return;
    heartRunning = true;
    const heartCanvas = document.getElementById("heartCanvas");
    const hctx = heartCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1,2);
    heartCanvas.width = innerWidth*dpr;
    heartCanvas.height = innerHeight*dpr;
    heartCanvas.style.width = innerWidth+"px";
    heartCanvas.style.height = innerHeight+"px";
    hctx.setTransform(dpr,0,0,dpr,0,0);
    const particles = [];
    for (let i=0;i<500;i++) {
      const t = Math.PI*2*i/500;
      const x = 16*Math.pow(Math.sin(t),3);
      const y = -(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
      particles.push({
        tx:innerWidth/2+x*Math.min(innerWidth/55,12),
        ty:innerHeight*.53+y*Math.min(innerWidth/55,12),
        x:innerWidth/2+(Math.random()-.5)*innerWidth,
        y:innerHeight/2+(Math.random()-.5)*innerHeight,
        delay:Math.random()*140
      });
    }
    let frame=0;
    function draw() {
      hctx.clearRect(0,0,innerWidth,innerHeight);
      particles.forEach((p,i) => {
        const progress=Math.min(1,Math.max(0,(frame-p.delay)/180));
        const eased=1-Math.pow(1-progress,3);
        const x=p.x+(p.tx-p.x)*eased;
        const y=p.y+(p.ty-p.y)*eased;
        hctx.beginPath();
        hctx.fillStyle=i%5===0?"rgba(217,187,130,.8)":"rgba(220,177,195,"+(.25+progress*.55)+")";
        hctx.arc(x,y,i%7===0?1.4:.75,0,Math.PI*2);
        hctx.fill();
      });
      frame++;
      if(frame<360) requestAnimationFrame(draw);
    }
    draw();
  }

  // Generated ambient music; off by default
  let audioContext=null;
  let musicNodes=[];
  let musicPlaying=false;
  const soundToggle=document.getElementById("soundToggle");
  soundToggle.addEventListener("click",()=>musicPlaying?stopMusic():startMusic());
  function startMusic() {
    audioContext=audioContext||new (window.AudioContext||window.webkitAudioContext)();
    const master=audioContext.createGain();
    master.gain.value=.035;
    master.connect(audioContext.destination);
    [220,277.18,329.63].forEach((freq,i)=>{
      const osc=audioContext.createOscillator();
      const gain=audioContext.createGain();
      osc.type=i===0?"sine":"triangle";
      osc.frequency.value=freq;
      gain.gain.value=i===0?.38:.11;
      osc.connect(gain);gain.connect(master);osc.start();
      musicNodes.push(osc,gain);
    });
    musicNodes.push(master);
    musicPlaying=true;
    soundToggle.classList.add("playing");
    soundToggle.setAttribute("aria-pressed","true");
    soundToggle.setAttribute("aria-label","Turn music off");
    soundToggle.querySelector(".sound-label").innerHTML="Music <b>On</b>";
  }
  function stopMusic() {
    musicNodes.forEach(node=>{
      if(node.stop){try{node.stop();}catch(_){}}
      if(node.disconnect)node.disconnect();
    });
    musicNodes=[];
    musicPlaying=false;
    soundToggle.classList.remove("playing");
    soundToggle.setAttribute("aria-pressed","false");
    soundToggle.setAttribute("aria-label","Turn music on");
    soundToggle.querySelector(".sound-label").innerHTML="Music <b>Off</b>";
  }

  document.addEventListener("keydown",event=>{
    if(event.key==="ArrowRight")goToScene(currentScene+1);
    if(event.key==="ArrowLeft")goToScene(currentScene-1);
  });
})();
