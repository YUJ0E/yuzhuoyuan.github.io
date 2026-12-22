---
layout: homepage
---

<h2 id="about"><span id="-hi-there-im-zhuoyuan">👋 About Me</span></h2>

I study how robots can learn from their own mistakes. In [F4R](https://yuj0e.github.io/F4R_Website/), we recreate real-world failures in simulation so robots can practice and try again in the real world.

I’m a Research Assistant at [MARS Lab](https://marslab.tech/) at Nanyang Technological University, working with Prof. [Jianfei Yang](https://marsyang.site/). I earned my M.Eng. in Mechanical Engineering at the National University of Singapore, where I studied robotics under Prof. [Chee Meng Chew](https://sites.google.com/site/cmchewhome/home) and Prof. [Hongliang Guo](https://scholar.google.com.sg/citations?user=vR9kUw8AAAAJ&hl=en). I received my B.Eng. in Aircraft Design and Engineering from Northwestern Polytechnical University.

<h2 id="interests"><span id="-research-interests">🦾 Research Interests</span></h2>

<div class="interest-tags">
  {% for topic in site.data.publications.topics %}<a href="#publications" data-topic="{{ topic.id }}">{{ topic.label }}</a>{% endfor %}
</div>

<h2 id="news"><span id="-news">📢 News</span></h2>

<div class="news-panel">
<ul class="news-list" id="news-list">
  <li><time datetime="2026-12">Dec 2026</time><span>🎉 <a href="https://eugshang.github.io/Skytopia/">Skytopia</a> was accepted to ICLR 2027.</span></li>
  <li><time datetime="2026-11">Nov 2026</time><span>🎉 <a href="https://yuj0e.github.io/F4R_Website/">F4R</a> was accepted to AAAI 2027.</span></li>
  <li><time datetime="2026-09">Sep 2026</time><span>🚀 I joined MARS Lab at NTU as a Research Assistant.</span></li>
  <li><time datetime="2025-11">Nov 2025</time><span>🚀 I started a research internship at Dexmal.</span></li>
  <li><time datetime="2025-10">Oct 2025</time><span>✈️ I attended IROS 2025 in Hangzhou, China.</span></li>
  <li><time datetime="2025-05">May 2025</time><span>🎓 I completed my M.Eng. in Mechanical Engineering at NUS.</span></li>
  <li><time datetime="2025-04">Apr 2025</time><span>🎉 Our paper on <a href="https://ieeexplore.ieee.org/document/10948339">reliable multi-robot navigation</a> was accepted by IEEE RA-L.</span></li>
  <li><time datetime="2024-05">May 2024</time><span>💼 I joined A*STAR as a research intern.</span></li>
  <li><time datetime="2023-08">Aug 2023</time><span>🚀 I started my M.Eng. at NUS.</span></li>
</ul>
<button type="button" class="news-toggle" aria-expanded="false" aria-controls="news-list" hidden>Show all news</button>
</div>

{% include_relative _includes/publications.md %}

<h2 id="education"><span id="-education">🎓 Education</span></h2>

<div class="experience-list">
  <div class="experience-item">
    <div class="experience-logo"><img class="logo-compact" src="./assets/img/nus-logo.png" alt="National University of Singapore logo"></div>
    <div class="experience-main">
      <div class="experience-title">National University of Singapore (NUS)</div>
      <div class="experience-subtitle">College of Design and Engineering</div>
      <div class="experience-detail">M.Eng. in Mechanical Engineering (by research)</div>
    </div>
    <div class="experience-meta"><strong>Aug. 2023 - May 2025</strong><span>Singapore</span></div>
  </div>
  <div class="experience-item">
    <div class="experience-logo"><img src="./assets/img/npu.png" alt="Northwestern Polytechnical University logo"></div>
    <div class="experience-main">
      <div class="experience-title">Northwestern Polytechnical University (NWPU)</div>
      <div class="experience-subtitle">School of Aeronautics</div>
      <div class="experience-detail">B.Eng. in Aircraft Design and Engineering</div>
    </div>
    <div class="experience-meta"><strong>Sep. 2019 - Jul. 2023</strong><span>Xi'an, China</span></div>
  </div>
</div>

<h2 id="experience"><span id="-research-experience">🔬 Research Experience</span></h2>

<div class="experience-list">
  <div class="experience-item">
    <div class="experience-logo"><img src="./assets/img/mars_lab.png" alt="Nanyang Technological University logo"></div>
    <div class="experience-main">
      <div class="experience-title">MARS Lab, Nanyang Technological University</div>
      <div class="experience-subtitle">Research Assistant - Embodied AI</div>
    </div>
    <div class="experience-meta"><strong>Sep. 2026 - Present</strong><span>Singapore</span></div>
  </div>
  <div class="experience-item">
    <div class="experience-logo"><img src="./assets/img/dexmal_logo.png" alt="Dexmal logo"></div>
    <div class="experience-main">
      <div class="experience-title">Dexmal</div>
      <div class="experience-subtitle">Research Intern - Real to Sim to Real, Reinforcement Learning</div>
    </div>
    <div class="experience-meta"><strong>Nov. 2025 - Aug. 2026</strong><span>Beijing, China</span></div>
  </div>
  <div class="experience-item">
    <div class="experience-logo"><img src="./assets/img/uoa.png" alt="University of Auckland logo"></div>
    <div class="experience-main">
      <div class="experience-title">University of Auckland</div>
      <div class="experience-subtitle">Research Student - Hierarchical Robot Learning</div>
    </div>
    <div class="experience-meta"><strong>Aug. 2025 - Oct. 2025</strong><span>Auckland, New Zealand</span></div>
  </div>
  <div class="experience-item">
    <div class="experience-logo"><img src="./assets/img/astar.png" alt="A*STAR logo"></div>
    <div class="experience-main">
      <div class="experience-title">Agency for Science, Technology and Research</div>
      <div class="experience-subtitle">Research Intern - Multi-agent Path Finding</div>
    </div>
    <div class="experience-meta"><strong>May 2024 - Jan. 2025</strong><span>Singapore</span></div>
  </div>
</div>
