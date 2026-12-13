import MandoaGlyphs from './MandoaGlyphs.jsx';

export default function ChassisRails() {
  return (
    <>
      <div className="chassis-rail is-left" aria-hidden="true">
        <span className="rail-rivet" />
        <div className="rail-grip" />
        <div className="rail-ticks" />
        <div className="rail-glyph-slot">
          <MandoaGlyphs text="KODASHI" height={10} />
        </div>
        <div className="rail-grip" />
        <span className="rail-rivet" />
      </div>

      <div className="chassis-rail is-right" aria-hidden="true">
        <span className="rail-rivet" />
        <div className="rail-grip" />
        <div className="rail-glyph-slot">
          <MandoaGlyphs text="BESKAR" height={10} />
        </div>
        <div className="rail-ticks" />
        <div className="rail-grip" />
        <span className="rail-rivet" />
      </div>
    </>
  );
}
