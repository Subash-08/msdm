export default function HeroCubeArt() {
  return <div className="hero-art" aria-hidden="true">
    <picture>
      <source media="(max-width: 1100px)" srcSet="/home-hero-single-cube-mobile.webp" width="770" height="743" />
      <img src="/home-hero-single-cube.webp" alt="" width="1842" height="854" fetchPriority="high" />
    </picture>
    <svg className="hero-cube-mark" viewBox="0 0 1842 854" preserveAspectRatio="xMaxYMid slice">
      <defs>
        <filter id="hero-cube-white-mark" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 -1.35 0 0 1.35" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
        <image id="hero-cube-brand-mark" href="/msdm-icon.png" x="1254" y="376" width="150" height="170"
          preserveAspectRatio="xMidYMid meet" filter="url(#hero-cube-white-mark)" />
      </defs>
      <use href="#hero-cube-brand-mark" />
    </svg>
    <svg className="hero-cube-mark hero-cube-mark--mobile" viewBox="1040 65 770 743" preserveAspectRatio="xMaxYMid slice">
      <use href="#hero-cube-brand-mark" />
    </svg>
  </div>;
}
