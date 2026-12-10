// Slika u tri formata (AVIF, WebP, JPG) i više veličina; browser sam bira najmanji fajl koji mu odgovara.
// Fajlovi su u public/slike/... i zovu se "<ime>-<širina>.<format>", npr. manikir-nokti-badem-bordo-400.avif
// sizes: koliko je slika široka na ekranu (pomaže browseru da izabere pravu veličinu).
// mobilno (nije obavezno): drugi isečak za telefon, npr. { putanja, sirine, sizes, media: '(max-width: 760px)' }
// prioritet: slika na vrhu stranice (učitava se odmah i pre ostalih)
export default function Slika({ putanja, sirine = [400, 800], sizes, alt, width, height, className, loading = 'lazy', prioritet = false, mobilno }) {
  const niz = (p, s, format) => s.map((w) => `${p}-${w}.${format} ${w}w`).join(', ');
  const najveca = sirine[sirine.length - 1];
  return (
    <picture>
      {mobilno &&
        ['avif', 'webp', 'jpg'].map((f) => (
          <source
            key={`m-${f}`}
            media={mobilno.media}
            type={f === 'jpg' ? 'image/jpeg' : `image/${f}`}
            srcSet={niz(mobilno.putanja, mobilno.sirine, f)}
            sizes={mobilno.sizes}
          />
        ))}
      <source type="image/avif" srcSet={niz(putanja, sirine, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={niz(putanja, sirine, 'webp')} sizes={sizes} />
      <img
        src={`${putanja}-${najveca}.jpg`}
        srcSet={niz(putanja, sirine, 'jpg')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={prioritet ? 'eager' : loading}
        fetchPriority={prioritet ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
