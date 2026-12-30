document.addEventListener("DOMContentLoaded", function () {
  const navHTML = `
    <style>
      header, nav, [role="banner"], .yHy1rc, .plFg0c, .PsKE7e {
        background-color: transparent !important;
        background: transparent !important;
        box-shadow: none !important;
      }
      body {
        background-color: #212226 !important;
        color: #ffffff !important;
      }
      header a, header span, [role="banner"] a, [role="banner"] span {
        color: #ffffff !important;
      }

      .ts-nav {
        display: flex; justify-content: flex-end; align-items: center; gap: 18px;
        padding: 12px 24px; background: rgba(20, 20, 20, 0.85);
        font-family: 'Roboto', sans-serif; position: sticky; top: 0; z-index: 9999;
      }
      .ts-dropdown { position: relative; display: inline-block; }
      .ts-btn {
        background: none; border: none; color: #fff; font-size: 15px;
        cursor: pointer; padding: 6px 10px;
      }
      .ts-btn:hover { color: #4ade80; }
      .ts-menu {
        display: none; position: absolute; right: 0; top: 100%;
        background: #222; min-width: 210px; border-radius: 4px;
        box-shadow: 0 6px 16px rgba(0,0,0,0.5); padding: 6px 0;
      }
      .ts-dropdown:hover .ts-menu { display: block; }
      .ts-menu a {
        color: #eee; padding: 8px 16px; text-decoration: none;
        display: block; font-size: 14px;
      }
      .ts-menu a:hover { background: #333; color: #fff; }
      .ts-sub { padding-left: 28px !important; font-size: 13px !important; color: #bbb !important; }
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
          <a href="ProjectEmissaryPlus.html">Project Emissary+</a>
          <a href="VanillaPlus.html">Vanilla+</a>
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
  document.body.insertAdjacentHTML("afterbegin", navHTML);
});