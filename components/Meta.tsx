import Head from "next/head";
import { useRouter } from "next/router";

const SITE_URL = "https://www.akilesh.in";
const OG_IMAGE = "https://res.cloudinary.com/davkfrmah/image/upload/v1725990570/Akilesh/a%20doughnut.png";
const DEFAULT_TITLE = "Freelance Developer & Designer • Akilesh";
const DEFAULT_DESCRIPTION =
  "Freelance web developer in Coimbatore. Experts in Web Design/Development, App Developer & E commerce.";

export default function Meta() {
  const { asPath } = useRouter();
  const url = `${SITE_URL}${asPath === "/" ? "/" : asPath.split(/[?#]/)[0]}`;

  return (
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.png" />
      <link rel="me" href="https://mastodon.social/@akilesh_io" />

      <title key="title">{DEFAULT_TITLE}</title>
      <meta key="description" name="description" content={DEFAULT_DESCRIPTION} />
      <meta key="robots" name="robots" content="index,follow" />
      <link key="canonical" rel="canonical" href={url} />

      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:locale" property="og:locale" content="en_IE" />
      <meta key="og:url" property="og:url" content={url} />
      <meta key="og:site_name" property="og:site_name" content="Akilesh • Freelance Developer" />
      <meta key="og:title" property="og:title" content="Akilesh • Freelance Developer" />
      <meta
        key="og:description"
        property="og:description"
        content="Helping businesses to build a strong online presence with a modern website and mobile app. Located in Coimbatore, India."
      />
      <meta key="og:image" property="og:image" content={OG_IMAGE} />
      <meta key="og:image:alt" property="og:image:alt" content="Akilesh" />
      <meta key="og:image:width" property="og:image:width" content="1200" />
      <meta key="og:image:height" property="og:image:height" content="630" />

      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:site" name="twitter:site" content="@akilesh_io" />
      <meta key="twitter:creator" name="twitter:creator" content="@akilesh_io" />
    </Head>
  );
}

type PageSeoProps = { title: string; description?: string; noindex?: boolean };

export function PageSeo({ title, description, noindex }: PageSeoProps) {
  const fullTitle = `${title} • Akilesh`;
  return (
    <Head>
      <title key="title">{fullTitle}</title>
      <meta key="og:title" property="og:title" content={fullTitle} />
      {description && <meta key="description" name="description" content={description} />}
      {description && <meta key="og:description" property="og:description" content={description} />}
      {noindex && <meta key="robots" name="robots" content="noindex,follow" />}
    </Head>
  );
}
