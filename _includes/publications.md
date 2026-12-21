<h2 id="publications" style="margin: 2px 0px -15px;">📝 Selected Papers</h2>

<div class="publications">
<ol class="bibliography">

{% for link in site.data.publications.main %}

{% if link.page %}{% assign primary_link = link.page %}{% else %}{% assign primary_link = link.pdf %}{% endif %}
<li class="pub-card">
{% if primary_link %}<a class="pub-card-link" href="{{ primary_link }}" target="_blank" rel="noopener" aria-label="{{ link.title }}"></a>{% endif %}
<div class="pub-row">
  <div class="col-sm-3 abbr{% if link.video or link.image_still %} animated-cover{% endif %}" style="position: relative;padding-right: 15px;padding-left: 15px;">
    {% if link.video %}
    <a href="{{ link.video }}" target="_blank" rel="noopener" title="{{ link.image_alt | escape }}" aria-label="Play full-size video. {{ link.image_alt | escape }}">
      <video class="teaser img-fluid z-depth-1" width="640" height="360" muted loop playsinline preload="none" poster="{{ link.image }}" src="{{ link.video }}" aria-hidden="true"></video>
    </a>
    {% elsif link.image_still %}
    <a href="{{ link.image }}" target="_blank" rel="noopener" title="View full-size animation">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcset="{{ link.image_still }}">
        <img src="{{ link.image }}" class="teaser img-fluid z-depth-1" alt="{{ link.image_alt | escape }}" loading="lazy" decoding="async">
      </picture>
    </a>
    {% elsif link.image %}
    <img src="{{ link.image }}" class="teaser img-fluid z-depth-1{% if link.image_transparent %} teaser-transparent{% endif %}">
    {% endif %}
    {% if link.conference_short %} 
    <abbr class="badge">{{ link.conference_short }}</abbr>
    {% endif %}
  </div>
  <div class="col-sm-9" style="position: relative;padding-right: 15px;padding-left: 20px;">
      <div class="title"><a href="{{ primary_link }}" target="_blank" rel="noopener">{{ link.title }}</a></div>
      <div class="author">{{ link.authors }}</div>
      <div class="periodical"><em>{{ link.conference }}</em>
      </div>
    <div class="links">
      {% if link.pdf %} 
      <a href="{{ link.pdf }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">PDF</a>
      {% endif %}
      {% if link.code %} 
      <a href="{{ link.code }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Code</a>
      {% endif %}
      {% if link.page %} 
      <a href="{{ link.page }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Project Page</a>
      {% endif %}
      {% if link.bibtex %} 
      <a href="{{ link.bibtex }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">BibTex</a>
      {% endif %}
      {% if link.notes %} 
      <strong> <i style="color:#e74d3c">{{ link.notes }}</i></strong>
      {% endif %}
      {% if link.others %} 
      {{ link.others }}
      {% endif %}
    </div>
  </div>
</div>
</li>

{% endfor %}

</ol>
</div>

<script src="{{ '/assets/js/paper-videos.js' | relative_url }}" defer></script>

