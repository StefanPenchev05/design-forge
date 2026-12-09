type Props = { id: string; label: string; value: string; onChange: (value: string) => void };

export function TitleField({ id, label, value, onChange }: Props) {
  return <label htmlFor={id}>{label}<input id={id} value={value} onChange={event => onChange(event.target.value)} /></label>;
}
