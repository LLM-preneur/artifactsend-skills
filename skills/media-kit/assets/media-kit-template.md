# Media kit template

One self-contained HTML page for a newsletter or publication media kit. Copy the block below into a new .html file and replace every bracketed field.

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>[Publication] media kit, Q1 2027</title>
<!-- Media kit template for anyone who sells placements: newsletters, podcasts, review and "best X" list sites.
     Replace every [bracket]. Change --brand to your color. One slide per 16:9 section; prints one slide per page.
     Share it as an ArtifactSend link: you see who opened it, which slide they stayed on, and buyers can ask it questions. -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Instrument+Sans:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{--brand:#2b4bd8;--ink:#15171c;--muted:#5d6170;--line:#e3e1dc;--paper:#ffffff;--tint:#eef1fd;
  --display:"Bricolage Grotesque",Georgia,serif;--body:"Instrument Sans",system-ui,sans-serif}
*{box-sizing:border-box}
body{margin:0;background:#d9d8d4;color:var(--ink);font:16px/1.5 var(--body)}
.deck{display:grid;gap:28px;padding:28px;justify-content:center}
.slide{width:min(1100px,94vw);aspect-ratio:16/9;background:var(--paper);border-radius:6px;padding:4.2% 5%;position:relative;
  overflow:hidden;display:grid;grid-template-rows:auto 1fr;gap:3%;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.slide>header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid var(--ink);padding-bottom:1.2%}
.slide>header h2{margin:0;font:800 clamp(18px,2.6vw,30px)/1.05 var(--display);letter-spacing:-.02em}
.slide>header span{font-size:clamp(10px,1vw,13px);color:var(--muted)}
.fill{color:var(--brand);font-weight:600}
h1{margin:0;font:800 clamp(40px,7vw,86px)/.95 var(--display);letter-spacing:-.035em}
p{margin:0}
.big{font:800 clamp(30px,4.6vw,58px)/1 var(--display);letter-spacing:-.03em}
.label{font-size:clamp(11px,1.1vw,14px);color:var(--muted)}
.grid{display:grid;gap:3%;align-content:start;align-items:start}
.slide>header .fill{font:inherit;color:var(--brand)}
.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}
.card{border:1px solid var(--line);border-radius:10px;padding:5% 6%;display:flex;flex-direction:column;gap:6px;min-width:0}
.card.tint{background:var(--tint);border-color:transparent}
.quote{font:500 clamp(14px,1.5vw,19px)/1.35 var(--display)}
.who{font-size:clamp(11px,1vw,13px);color:var(--muted)}
.bar{display:grid;grid-template-columns:9em 1fr 3em;align-items:center;gap:10px;font-size:clamp(11px,1.15vw,14px)}
.bar i{display:block;height:10px;border-radius:5px;background:var(--brand)}
table{width:100%;border-collapse:collapse;font-size:clamp(11px,1.2vw,15px)}
th,td{text-align:left;padding:1.4% 1.6%;border-bottom:1px solid var(--line);vertical-align:top}
thead th{font-size:.85em;color:var(--muted);font-weight:600}
.cover{background:var(--brand);color:#fff;grid-template-rows:1fr auto}
.cover .label,.cover .who{color:rgba(255,255,255,.78)}
.cover .fill{color:#fff;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.ad{border:1px solid var(--line);border-radius:10px;padding:5%;font-size:clamp(11px,1.1vw,14px);background:#fbfbfa}
.ad b{display:block;margin-bottom:6px;font-size:.8em;color:var(--muted);font-weight:600}
.note{position:absolute;right:5%;bottom:3.2%;font-size:clamp(9px,.85vw,11px);color:var(--muted)}
@media print{body{background:#fff}.deck{padding:0;gap:0}.slide{width:100%;box-shadow:none;border-radius:0;page-break-after:always}}

/* slide mode: one slide at a time, sized to the window; arrows, keys, click and swipe move between them */
html,body{height:100%}
body.present{background:#1b1c20;overflow:hidden}
.present .deck{height:100%;padding:0 0 72px;gap:0;place-items:center;place-content:center}
.present .slide{display:none;width:min(94vw,calc((100vh - 110px) * 16 / 9));box-shadow:0 20px 60px rgba(0,0,0,.35)}
.present .slide.on{display:grid}
.nav{display:none}
.present .nav{display:flex;position:fixed;left:50%;bottom:18px;transform:translateX(-50%);align-items:center;gap:14px;
  background:rgba(255,255,255,.1);border-radius:999px;padding:6px;color:#fff;font:600 14px var(--body)}
.nav button{width:40px;height:40px;border-radius:50%;border:0;background:#fff;color:var(--ink);font:700 18px/1 var(--body);cursor:pointer}
.nav button:disabled{opacity:.35;cursor:default}
.nav button:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.nav output{min-width:4.5em;text-align:center}
.present .slide>header>span{display:none}
@media print{body.present{background:#fff;overflow:visible}.present .slide{display:grid !important;width:100%}.nav{display:none !important}}
</style>
</head>
<body>
<main class="deck">

<!-- 1. Cover: name, what it is, the period the numbers cover -->
<section class="slide cover" aria-label="Cover">
  <div style="align-self:end">
    <p class="label">Media kit, <span class="fill">[Q1 2027]</span></p>
    <h1><span class="fill">[Publication name]</span></h1>
    <p style="font-size:clamp(16px,2vw,24px);margin-top:2%;max-width:34em">A <span class="fill">[weekly newsletter / podcast / review site]</span> for <span class="fill">[who reads it, in five words]</span>.</p>
  </div>
  <p class="who"><span class="fill">[your@email.com]</span> &nbsp; <span class="fill">[site.com]</span></p>
</section>

<!-- 2. What it is: who is behind it and why readers trust them; logos of where readers work -->
<section class="slide" aria-label="What it is">
  <header><h2>What <span class="fill">[Publication]</span> is</h2><span>2 / 10</span></header>
  <div class="grid g2">
    <div style="display:flex;flex-direction:column;gap:14px;font-size:clamp(13px,1.45vw,18px)">
      <p>Written by <span class="fill">[name]</span>, <span class="fill">[role that earns trust, e.g. founder of X]</span>.</p>
      <p><span class="fill">[One line on what readers get each issue that they cannot get elsewhere.]</span></p>
      <p>Read by <span class="fill">[number]</span> <span class="fill">[founders, operators, buyers]</span> every <span class="fill">[week]</span>.</p>
    </div>
    <div class="card tint">
      <p class="label">Readers work at</p>
      <p style="font:600 clamp(14px,1.6vw,20px)/1.6 var(--display)"><span class="fill">[Company] [Company] [Company] [Company] [Company] [Company] [Company] [Company] [Company]</span></p>
      <p class="who">Only list companies you can show from your subscriber list or survey.</p>
    </div>
  </div>
</section>

<!-- 3. Proof readers care: real comments, with names and roles -->
<section class="slide" aria-label="What readers say">
  <header><h2>What readers say</h2><span>3 / 10</span></header>
  <div class="grid g3">
    <div class="card"><p class="quote">"<span class="fill">[A real reader comment, short.]</span>"</p><p class="who"><span class="fill">[Name, role, company]</span></p></div>
    <div class="card"><p class="quote">"<span class="fill">[A comment that mentions acting on something you wrote.]</span>"</p><p class="who"><span class="fill">[Name, role, company]</span></p></div>
    <div class="card"><p class="quote">"<span class="fill">[A comment about a past sponsor, if you have one.]</span>"</p><p class="who"><span class="fill">[Name, role, company]</span></p></div>
  </div>
</section>

<!-- 4. The numbers: reach, attention, clicks, each with its date and a benchmark -->
<section class="slide" aria-label="Audience numbers">
  <header><h2>The numbers</h2><span>4 / 10</span></header>
  <div class="grid g3" style="align-content:start">
    <div class="card"><p class="label">Active readers</p><p class="big"><span class="fill">[131,550]</span></p><p class="who">as of <span class="fill">[date]</span></p></div>
    <div class="card"><p class="label">Unique open rate</p><p class="big"><span class="fill">[40%]</span></p><p class="who">last 3 months; industry average <span class="fill">[19%]</span></p></div>
    <div class="card"><p class="label">Click-through rate</p><p class="big"><span class="fill">[4.5%]</span></p><p class="who">last 3 months; industry average <span class="fill">[2.3%]</span></p></div>
    <div class="card"><p class="label">Where they are</p><p style="font-size:clamp(12px,1.3vw,16px)"><span class="fill">[US 88%, Europe 4%, Canada 3%, other 5%]</span></p></div>
    <div class="card"><p class="label">Age</p><p style="font-size:clamp(12px,1.3vw,16px)"><span class="fill">[18-34: 45%, 35-54: 33%, other 22%]</span></p></div>
    <div class="card"><p class="label">For a site or list page</p><p style="font-size:clamp(12px,1.3vw,16px)">Monthly visits to <span class="fill">[the page the placement sits on]</span>, top searches and positions</p></div>
  </div>
</section>

<!-- 5. Who they are: role and skill, so a buyer can match their own customer -->
<section class="slide" aria-label="Who reads it">
  <header><h2>Who reads it</h2><span>5 / 10</span></header>
  <div class="grid g2">
    <div class="card"><p class="label">Primary role</p>
      <div class="bar"><span><span class="fill">[Founder]</span></span><i style="width:60%"></i><span>[60%]</span></div>
      <div class="bar"><span><span class="fill">[Employee]</span></span><i style="width:20%"></i><span>[20%]</span></div>
      <div class="bar"><span><span class="fill">[Freelancer]</span></span><i style="width:10%"></i><span>[10%]</span></div>
      <div class="bar"><span><span class="fill">[Investor]</span></span><i style="width:5%"></i><span>[5%]</span></div>
    </div>
    <div class="card"><p class="label">Primary skill</p>
      <div class="bar"><span><span class="fill">[Marketing]</span></span><i style="width:20%"></i><span>[20%]</span></div>
      <div class="bar"><span><span class="fill">[Product]</span></span><i style="width:15%"></i><span>[15%]</span></div>
      <div class="bar"><span><span class="fill">[Engineering]</span></span><i style="width:15%"></i><span>[15%]</span></div>
      <div class="bar"><span><span class="fill">[Sales]</span></span><i style="width:12.5%"></i><span>[12.5%]</span></div>
    </div>
  </div>
</section>

<!-- 6. Placements and prices: what the buyer gets, in a table they can compare -->
<section class="slide" aria-label="Placements and prices">
  <header><h2>Placements</h2><span>6 / 10</span></header>
  <table>
    <thead><tr><th>Placement</th><th>What you get</th><th>Price</th></tr></thead>
    <tbody>
      <tr><th scope="row"><span class="fill">[Main sponsor]</span></th><td><span class="fill">[150 words of native copy, the only sponsor in the issue, logo in the header, 2 links]</span></td><td><span class="fill">[$X per issue]</span></td></tr>
      <tr><th scope="row"><span class="fill">[Secondary]</span></th><td><span class="fill">[50 words lower in the issue, 1 link]</span></td><td><span class="fill">[$X]</span></td></tr>
      <tr><th scope="row"><span class="fill">[Listing on a "best X" page]</span></th><td><span class="fill">[Numbered place, your description, a do-follow link, kept for 12 months]</span></td><td><span class="fill">[$X a year]</span></td></tr>
      <tr><th scope="row"><span class="fill">[Bundle]</span></th><td><span class="fill">[3 issues, copy tested and tuned between sends]</span></td><td><span class="fill">[$X]</span></td></tr>
    </tbody>
  </table>
</section>

<!-- 7. Case study one: hard results and the sponsor's own words, next to the actual ad -->
<section class="slide" aria-label="Case study">
  <header><h2>Case study: <span class="fill">[Sponsor]</span></h2><span>7 / 10</span></header>
  <div class="grid g2">
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="grid g2"><div class="card tint"><p class="label">Results</p><p class="big"><span class="fill">[41]</span></p><p class="who"><span class="fill">[demos booked from 2 issues]</span></p></div>
      <div class="card tint"><p class="label">Return</p><p class="big"><span class="fill">[~50x]</span></p><p class="who"><span class="fill">[on ad spend]</span></p></div></div>
      <p class="quote">"<span class="fill">[What the sponsor said about the results.]</span>"</p>
      <p class="who"><span class="fill">[Name, title, company]</span></p>
    </div>
    <div class="ad"><b>The ad as it ran</b><span class="fill">[Paste the sponsor copy here, or a picture of it.]</span></div>
  </div>
</section>

<!-- 8. Case study two: a different goal (signups, clicks), so buyers see more than one fit -->
<section class="slide" aria-label="Second case study">
  <header><h2>Case study: <span class="fill">[Sponsor]</span></h2><span>8 / 10</span></header>
  <div class="grid g2">
    <div style="display:flex;flex-direction:column;gap:12px;font-size:clamp(13px,1.4vw,17px)">
      <p><span class="fill">[1.7%]</span> click-through, <span class="fill">[thousands]</span> of unique clicks</p>
      <p><span class="fill">[What made the copy work: a confession, a number, a joke readers shared.]</span></p>
      <p class="quote">"<span class="fill">[Sponsor quote.]</span>"</p>
      <p class="who"><span class="fill">[Name, title, company]</span></p>
    </div>
    <div class="ad"><b>The ad as it ran</b><span class="fill">[Sponsor copy.]</span></div>
  </div>
</section>

<!-- 9. Why the voice sells: proof readers act on recommendations, beyond ads -->
<section class="slide" aria-label="Readers act">
  <header><h2>Readers act on what we recommend</h2><span>9 / 10</span></header>
  <div class="grid g3">
    <div class="card"><p class="big"><span class="fill">[750+]</span></p><p><span class="fill">[readers bought a book we wrote about]</span></p></div>
    <div class="card"><p class="big"><span class="fill">[$12,500]</span></p><p><span class="fill">[event or product we sold out, and how many applied]</span></p></div>
    <div class="card"><p class="big"><span class="fill">[x]</span></p><p><span class="fill">[any other time readers took action]</span></p></div>
  </div>
</section>

<!-- 10. Next step: one clear action and dates -->
<section class="slide cover" aria-label="Book a placement">
  <div style="align-self:center">
    <p class="label">Next open dates: <span class="fill">[Jan 12, Jan 26, Feb 9]</span></p>
    <h1 style="font-size:clamp(34px,5.6vw,68px)">Book a placement</h1>
    <p style="font-size:clamp(16px,2vw,24px);margin-top:2%">Reply to this link with your dates, or write to <span class="fill">[your@email.com]</span>.</p>
  </div>
  <p class="who">Numbers checked <span class="fill">[date]</span>.</p>
</section>

</main>
<nav class="nav" aria-label="Slides">
  <button type="button" class="prev" aria-label="Previous slide">&#8592;</button>
  <output aria-live="polite">1 / 10</output>
  <button type="button" class="next" aria-label="Next slide">&#8594;</button>
</nav>
<script>
(function () {
  var slides = [].slice.call(document.querySelectorAll(".slide"));
  var out = document.querySelector(".nav output"), prev = document.querySelector(".nav .prev"), next = document.querySelector(".nav .next");
  var i = Math.max(0, Math.min(slides.length - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1));
  document.body.classList.add("present");
  function show(n) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach(function (s, k) { s.classList.toggle("on", k === i); });
    out.textContent = (i + 1) + " / " + slides.length;
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    history.replaceState(null, "", "#" + (i + 1));
  }
  prev.onclick = function () { show(i - 1); };
  next.onclick = function () { show(i + 1); };
  document.addEventListener("keydown", function (e) {
    if (/^(ArrowRight|PageDown| )$/.test(e.key)) { e.preventDefault(); show(i + 1); }
    else if (/^(ArrowLeft|PageUp)$/.test(e.key)) { e.preventDefault(); show(i - 1); }
    else if (e.key === "Home") show(0); else if (e.key === "End") show(slides.length - 1);
  });
  /* click the right two thirds of a slide for the next one, the left third for the previous; links still work */
  document.querySelector(".deck").addEventListener("click", function (e) {
    if (e.target.closest("a, button")) return;
    var s = slides[i].getBoundingClientRect();
    show(e.clientX < s.left + s.width / 3 ? i - 1 : i + 1);
  });
  var x0 = null;
  document.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
  });
  show(i);
})();
</script>
</body>
</html>

````
