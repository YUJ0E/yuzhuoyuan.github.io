<h2 id="publications">📝 Selected Papers</h2>

<div class="publications">
{% if site.google_scholar %}
<p class="scholar-note">See <a href="{{ site.google_scholar | escape }}" target="_blank" rel="noopener">Google Scholar<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12 13 3M5 3h8v8"/></svg></a> for my full list of publications.</p>
{% endif %}
<p class="author-key"><span><b>*</b> Co-first author</span><span><b>†</b> Corresponding author</span></p>
<div class="paper-filters" role="group" aria-label="Filter papers by topic" hidden>
  <button type="button" data-topic="all" aria-pressed="true">All</button>
  {% for topic in site.data.publications.topics %}
  <button type="button" data-topic="{{ topic.id }}" aria-pressed="false">{{ topic.label }}</button>
  {% endfor %}
</div>
<span class="paper-status" role="status"></span>
{% for group in site.data.publications.groups %}
{% assign papers = site.data.publications.main | where: "status", group.id %}
{% if papers.size > 0 %}
<div class="paper-group">
<h3>{{ group.label | escape }}</h3>
<ol class="bibliography">

{% for link in papers %}

{% if link.page %}{% assign primary_link = link.page %}{% else %}{% assign primary_link = link.pdf %}{% endif %}
<li class="pub-card" data-topics="{{ link.topics | join: ' ' }}">
{% if primary_link %}<a class="pub-card-link" href="{{ primary_link }}" target="_blank" rel="noopener" aria-label="{{ link.title }}"></a>{% endif %}
<div class="pub-row">
  <div class="col-sm-3 abbr{% if link.video %} animated-cover{% endif %}" style="position: relative;padding-right: 15px;padding-left: 15px;">
    {% if link.video %}
    <a href="{{ link.video }}" target="_blank" rel="noopener" title="{{ link.image_alt | escape }}" aria-label="Play full-size video. {{ link.image_alt | escape }}">
      <video class="teaser img-fluid z-depth-1" width="640" height="360" muted loop playsinline preload="none" poster="{{ link.image }}" src="{{ link.video }}" aria-hidden="true"></video>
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
      {% assign authors = link.authors | split: ", " %}
      <div class="author">
        <span class="byline">{% for author in authors %}<span>{{ author }}</span>{% unless forloop.last %}, {% endunless %}{% endfor %}</span>
        <button type="button" class="all-authors" aria-haspopup="dialog" aria-label="View all {{ authors.size }} authors of {{ link.title | escape }}" title="View all {{ authors.size }} authors" hidden>
          <svg width="16" height="16" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="6" r="3"/><path d="M1.5 16.5c0-6.5 11-6.5 11 0M13 3.5a3 3 0 0 1 0 5.8M14.5 12c2.5.5 4 2 4 4.5"/></svg>{{ authors.size }}
        </button>
      </div>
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
{% endif %}
{% endfor %}

<dialog class="authors-dialog" aria-labelledby="authors-heading">
  <form method="dialog"><button type="submit" aria-label="Close author list">×</button></form>
  <h3 id="authors-heading">Authors</h3>
  <p class="authors-title"></p>
  <div class="authors-full"></div>
  <p class="author-key"><span><b>*</b> Co-first author</span><span><b>†</b> Corresponding author</span></p>
</dialog>
</div>

<script src="{{ '/assets/js/paper-videos.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>

