/* ============================================================
   VACATURE OP DE HOMEPAGE - alleen dit blok aanpassen
   ============================================================ */
var VACATURE = {
  // true = tonen, false = verbergen (bijvoorbeeld als de vacature is ingevuld)
  actief: true,

  // 'foto'  = roze vlak met ronde foto
  // 'kaart' = witte kaart met foto
  // 'balk'  = smalle balk zonder foto
  variant: 'foto',

  titel: 'Vacature enthousiaste logopedist',
  tekst: 'Aan de slag in een gezellige praktijk, met een hecht team en de ruimte om te groeien?',
  werkdagen: '3 tot 4 dagen per week',
  locaties: 'Dedemsvaart, Den Ham en/of Marle',

  // Jaar-maand-dag. Na deze dag verdwijnt de vacature vanzelf.
  // Laat leeg ('') als er geen sluitingsdatum is.
  sluitdatum: '2027-01-31',

  pdf: 'assets/documents/Centrum2spraak_Vacature_2027.pdf',
  email: 'info@centrum2spraak.nl',
  foto: 'assets/images/vacature-2027.jpg',
  fotoOmschrijving: 'Lachende logopedist aan tafel met een kind tijdens een behandeling'
};

/* ============================================================
   Techniek - hieronder hoeft niets aangepast te worden.
   Voorbeeld bekijken zonder iets te wijzigen (ook als actief
   op false staat): zet ?vacature=foto, ?vacature=kaart of
   ?vacature=balk achter het adres van de homepage.
   ============================================================ */
(function (v, script) {
  var varianten = ['foto', 'kaart', 'balk'];
  var voorbeeld = new URLSearchParams(location.search).get('vacature');
  var isVoorbeeld = varianten.indexOf(voorbeeld) !== -1;
  var variant = isVoorbeeld ? voorbeeld : v.variant;
  if (varianten.indexOf(variant) === -1) variant = 'foto';

  var d = v.sluitdatum ? v.sluitdatum.split('-').map(Number) : null;
  var verlopen = d && new Date() >= new Date(d[0], d[1] - 1, d[2] + 1);
  if (!isVoorbeeld && (!v.actief || verlopen)) return;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }

  var datum = d && new Date(d[0], d[1] - 1, d[2]).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
  var feiten = [v.werkdagen, v.locaties, datum && 'Solliciteer voor ' + datum]
    .filter(Boolean)
    .map(function (f) { return '<li>' + esc(f) + '</li>'; })
    .join('');

  var vorm = 'M58 128C84 48 206 30 312 30c112 0 164 46 164 146 0 136-82 268-218 268C118 444 14 266 58 128Z';
  var foto = '';
  if (variant === 'foto') {
    foto = '<svg class="vacature-banner-photo" viewBox="30 10 465 455" role="img" aria-label="' + esc(v.fotoOmschrijving) + '">' +
      '<defs><clipPath id="vacature-blob"><path d="' + vorm + '"/></clipPath></defs>' +
      '<image href="' + esc(v.foto) + '" x="-85" y="20" width="645" height="430" preserveAspectRatio="xMidYMid slice" clip-path="url(#vacature-blob)"/>' +
      '<g fill="none" stroke="#fff" stroke-width="4">' +
      '<path d="' + vorm + '" transform="rotate(-7 260 240) translate(12 6)"/>' +
      '<path d="' + vorm + '" transform="rotate(9 260 240) translate(-8 2)"/></g></svg>';
  } else if (variant === 'kaart') {
    foto = '<img class="vacature-banner-photo" src="' + esc(v.foto) + '" alt="' + esc(v.fotoOmschrijving) + '">';
  }

  script.insertAdjacentHTML('afterend',
    '<section class="vacature-banner vacature-banner-' + variant + '" aria-labelledby="vacature-banner-heading">' +
      '<div class="container"><div class="vacature-banner-inner">' + foto +
        '<div class="vacature-banner-copy">' +
          '<h2 id="vacature-banner-heading">' + esc(v.titel) + '</h2>' +
          (variant === 'balk' ? '' : '<p>' + esc(v.tekst) + '</p>') +
          '<ul class="vacature-banner-facts">' + feiten + '</ul>' +
        '</div>' +
        '<div class="vacature-banner-actions">' +
          '<a href="' + esc(v.pdf) + '" class="btn vacature-banner-btn" target="_blank" rel="noopener">Bekijk de vacature</a>' +
          (variant === 'balk' ? '' : '<a href="mailto:' + esc(v.email) + '?subject=Sollicitatie" class="vacature-banner-mail">Mail je cv en brief</a>') +
        '</div>' +
      '</div></div></section>');
})(VACATURE, document.currentScript);
