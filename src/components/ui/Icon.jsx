export default function Icon({ icon: Glyph, tile = false }) {
  const graphic = (
    <Glyph className="ui-icon" size={22} strokeWidth={1.75} strokeLinecap="round"
      strokeLinejoin="round" color="currentColor" aria-hidden="true" focusable="false" />
  );
  return tile ? <span className="icon-tile">{graphic}</span> : graphic;
}
