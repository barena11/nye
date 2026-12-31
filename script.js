// intro: plays once, then slides away. Skip button ends it early.
(function(){
  var intro = document.getElementById("intro");
  if(!intro) return;
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var closed = false;
  var timer;
  try{ history.scrollRestoration = "manual"; }catch(err){}
  window.scrollTo(0, 0);
  root.classList.add("locked");

  function close(){
    if(closed) return;
    closed = true;
    clearTimeout(timer);
    root.classList.remove("locked");
    intro.remove();
    window.dispatchEvent(new Event("scroll"));
  }
  intro.addEventListener("animationend", function(e){
    if(e.target === intro) close();
  });
  timer = setTimeout(close, reduce ? 2400 : 4600);

  document.getElementById("introSkip").addEventListener("click", function(){
    if(reduce){ close(); return; }
    intro.style.animation = "intro-skip .6s cubic-bezier(.7,0,.2,1) forwards";
    setTimeout(close, 700);
  });
})();

(function(){
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var screens = Array.prototype.slice.call(document.querySelectorAll(".screen")).map(function(sec){
    return {sec: sec, items: Array.prototype.slice.call(sec.querySelectorAll("[data-speed]"))};
  });
  var ticking = false;

  // When a section is centred on screen, its items sit exactly where they are designed.
  // Away from centre, each item shifts in proportion to its own data-speed.
  function update(){
    ticking = false;
    if(reduce) return;
    var vh = window.innerHeight;
    screens.forEach(function(s){
      var r = s.sec.getBoundingClientRect();
      if(r.bottom < -vh * .6 || r.top > vh * 1.6) return;
      var offset = (r.top + r.height / 2) - vh / 2;
      s.items.forEach(function(el){
        var k = parseFloat(el.getAttribute("data-speed")) * (window.innerWidth <= 640 ? 0.45 : 1); // gentler drift on phones
        el.style.transform = k ? "translate3d(0," + (-offset * k).toFixed(1) + "px,0)" : "";
      });
    });
  }
  function onScroll(){ if(!ticking){ ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, {passive:true});
  window.addEventListener("resize", onScroll);
  update();

  // turn a card over
  Array.prototype.forEach.call(document.querySelectorAll(".flip"), function(btn){
    btn.addEventListener("click", function(){
      var on = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", on ? "false" : "true");
    });
  });
})();

var isLandscapePhone = window.innerHeight <= 520 && window.innerWidth > window.innerHeight;
var drift = isLandscapePhone ? 0.3 : (window.innerWidth <= 640 ? 0.45 : 1);
var k = parseFloat(el.getAttribute("data-speed")) * drift;

// welcome panel button scrolls to the first site panel
(function(){
  var btn = document.getElementById("enter");
  var target = document.getElementById("site");
  if(!btn || !target) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  btn.addEventListener("click", function(){
    target.scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "start"});
  });
})();
