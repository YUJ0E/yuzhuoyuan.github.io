<h2 id="publications" style="margin: 2px 0px -15px;">📝 Selected Publications</h2>

<div class="publications">
<ol class="bibliography">

{% for link in site.data.publications.main %}

{% if link.page %}{% assign primary_link = link.page %}{% else %}{% assign primary_link = link.pdf %}{% endif %}
<li class="pub-card">
{% if primary_link %}<a class="pub-card-link" href="{{ primary_link }}" target="_blank" rel="noopener" aria-label="{{ link.title }}"></a>{% endif %}
<div class="pub-row">
  <div class="col-sm-3 abbr{% if link.image_still %} animated-cover{% endif %}" style="position: relative;padding-right: 15px;padding-left: 15px;">
    {% if link.image_still %}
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

