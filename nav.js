document.addEventListener("DOMContentLoaded", function () {
  const navHTML = `
    <link rel="preconnect" href="https://googleapis.com">
    <link rel="preconnect" href="https://gstatic.com" crossorigin>
    <link href="https://googleapis.com" rel="stylesheet">
    <style>
      header, nav, [role="banner"], [role="banner"] div, .yHy1rc, .plFg0c, .PsKE7e {
        background: none !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      body {
        background-color: #212226 !important;
        color: #ffffff !important;
      }
      body, body *:not(.material-icons):not([class*="icon"]) {
        font-family: 'Silkscreen', 'Courier New', monospace !important;
      }

      [role="region"], [role="region"] *, .U26fgb, .oKubKe {
        color: #ffffff !important;
        border-color: #ffffff !important;
      }

      .ts-nav {
        display: flex; justify-content: flex-end; align-items: center; gap: 16px;
        padding: 10px 24px;
        background: rgba(20, 20, 24, 0.96);
        font-family: 'Silkscreen', 'Courier New', monospace !important;
        position: fixed;
        top: 0; left: 0; right: 0;
        z-index: 999999;
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      }
      .ts-dropdown { position: relative; display: inline-block; }
      .ts-btn {
        background: none; border: none; color: #fff;
        font-family: 'Silkscreen', 'Courier New', monospace !important;
        font-size: 13px; cursor: pointer; padding: 6px 10px;
      }
      .ts-btn:hover { color: #4ade80; }
      .ts-menu {
        display: none; position: absolute; right: 0; top: 100%;
        background: #1b1c20; min-width: 260px; border-radius: 4px;
        border: 1px solid #333;
        box-shadow: 0 6px 16px rgba(0,0,0,0.6); padding: 6px 0;
        max-height: 80vh; overflow-y: auto;
      }
      .ts-dropdown:hover .ts-menu { display: block; }
      .ts-menu a {
        color: #eee; padding: 8px 16px; text-decoration: none;
        display: block; font-size: 12px;
        font-family: 'Silkscreen', 'Courier New', monospace !important;
      }
      .ts-menu a:hover { background: #2d3038; color: #4ade80; }
      .ts-sub { padding-left: 26px !important; font-size: 11px !important; color: #bbb !important; }
    </style>

    <div class="ts-nav">
      <div class="ts-dropdown">
        <button class="ts-btn">Project Emissary+ ▾</button>
        <div class="ts-menu">
          <a href="ProjectEmissaryPlus.html">Project Emissary+ (Home)</a>
          <a href="ZeldaDuetStones.html">Zelda: The Duet Stones</a>
          <a href="VanillaPlus.html">Vanilla+</a>
          <a class="ts-sub" href="dojo.html">↳ The All-Star Dojo</a>
          <a class="ts-sub" href="fighters.html">• Characters</a>
          <a class="ts-sub" href="Stages.html">• Stages</a>
          <a class="ts-sub" href="Music.html">• Music</a>
          <a class="ts-sub" href="Items.html">• Items</a>
          <a class="ts-sub" href="Game%20Modes.html">• Game Modes</a>
          <a class="ts-sub" href="howto.html">• How to Play</a>
          <a class="ts-sub" href="Notices.html">• Notices</a>
          <a class="ts-sub" href="EX.html">• EX+</a>
          <a class="ts-sub" href="progress.html">↳ Progress Report</a>
          <a class="ts-sub" href="License.html">↳ License</a>
          <a href="CaveStory.html">Cave Story Mods</a>
          <a class="ts-sub" href="miserys-magica.html">↳ Misery's Magica</a>
          <a class="ts-sub" href="RR.html">↳ Robot's Revenge</a>
          <a class="ts-sub" href="MizaMed.html">↳ Misery's Meditation</a>
          <a class="ts-sub" href="BdayOct15.html">↳ Maru's Birthday</a>
          <a class="ts-sub" href="PS.html">↳ Puppy Story</a>
          <a class="ts-sub" href="WitchStoryPlus.html">↳ Witch Story+</a>
          <a class="ts-sub" href="TTS.html">↳ Time-to-Split</a>
          <a class="ts-sub" href="LL.html">↳ Love Story</a>
          <a class="ts-sub" href="WitchStory.html">↳ Witch Story</a>
          <a class="ts-sub" href="Wicca.html">Minecraft: Wicca</a>
          <a href="MarioStarland.html">Super Mario Starland</a>
          <a href="MetroidCivilWar.html">Metroid Civil War</a>
        </div>
      </div>

      <div class="ts-dropdown">
        <button class="ts-btn">Download ▾</button>
        <div class="ts-menu">
          <a href="Project%20Emissary.html">Project Emissary+</a>
          <a href="Vanilla.html">Vanilla+</a>
          <a href="TLoZ%20The%20Duet%20Stones.html">TLoZ: The Duet Stones</a>
        </div>
      </div>

      <div class="ts-dropdown">
        <button class="ts-btn">Information ▾</button>
        <div class="ts-menu">
          <a href="About%20Us.html">About Us</a>
          <a href="https://discord.com" target="_blank">Join our Discord!</a>
        </div>
      </div>
    </div>
  `;

  document.head.insertAdjacentHTML("beforeend", navHTML.match(/<link[\s\S]*?<\/style>/)[0]);
  document.body.insertAdjacentHTML("afterbegin", navHTML.match(/<div class="ts-nav">[\s\S]*$/)[0]);

  const navHeight = document.querySelector(".ts-nav").offsetHeight;
  document.body.style.setProperty("padding-top", navHeight + "px", "important");

  document.querySelectorAll("*").forEach(function (el) {
    if (!el.closest(".ts-nav")) {
      const style = getComputedStyle(el);
      const bg = style.backgroundColor;

      if (bg === "rgb(255, 255, 255)" || bg === "#ffffff") {
        el.style.setProperty("background", "none", "important");
        el.style.setProperty("background-color", "transparent", "important");
      }

      if (bg.startsWith("rgb(") && bg !== "rgb(255, 255, 255)" && bg !== "rgb(33, 34, 38)" && bg !== "rgba(0, 0, 0, 0)") {
        const rgb = bg.match(/\d+/g);
        if (rgb && Number(rgb[1]) > Number(rgb[0]) && Number(rgb[1]) > Number(rgb[2])) {
          el.style.setProperty("position", "relative", "important");
          el.style.setProperty("top", "0px", "important");
          el.style.setProperty("color", "#ffffff", "important");
          el.querySelectorAll("*").forEach(child => {
            child.style.setProperty("color", "#ffffff", "important");
            child.style.setProperty("border-color", "#ffffff", "important");
          });
        }
      }
    }
  });
});