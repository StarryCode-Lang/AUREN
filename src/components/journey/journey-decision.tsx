import type { ScenarioParameterOption } from "@/lib/journey/scenarios";
import { localize } from "@/lib/domain/localized";
import type { Lang } from "@/lib/i18n";
import styles from "@/components/journey/journey.module.css";

export function JourneyDecision<TId extends string>({
  id,
  legend,
  description,
  options,
  value,
  onChange,
  lang,
}: {
  id: string;
  legend: string;
  description: string;
  options: readonly ScenarioParameterOption<TId>[];
  value: TId;
  onChange: (value: TId) => void;
  lang: Lang;
}) {
  const descriptionId = `${id}-description`;
  return (
    <fieldset className={styles.decision} aria-describedby={descriptionId}>
      <legend>{legend}</legend>
      <p className={styles.fieldDescription} id={descriptionId}>{description}</p>
      <div className={styles.optionGrid}>
        {options.map((option) => (
          <label className={styles.option} key={option.id}>
            <input
              type="radio"
              name={id}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
            />
            <strong>{localize(option.label, lang)}</strong>
            <span>{localize(option.effect, lang)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
