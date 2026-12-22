import './BrandLogo.css';

export default function BrandLogo({ markClass, textClass }) {
  return (
    <>
      <span className="ab-app-mark" aria-hidden="true">
        <span className="ab-app-mark__glyph" />
        <span className="ab-app-mark__bookmark" />
      </span>
      <span className="ab-app-word">
        <span className={markClass}>After</span>
        <span className={textClass}> Break</span>
      </span>
    </>
  );
}
