import { displayTitle } from "@/lib/utils";

type Props = {
  eyebrow: string;
  eyebrowClass?: string;
  title: string;
  docRef?: string;
};

export default function PageHeader({ eyebrow, eyebrowClass, title, docRef }: Props) {
  return (
    <header className="page-header subhead" data-fade>
      <p className={`eyebrow ${eyebrowClass ?? ""}`}>{eyebrow}</p>
      <h1 className="page-h1">{displayTitle(title)}</h1>
      {docRef ? <p className="doc-ref">{docRef}</p> : null}
    </header>
  );
}
