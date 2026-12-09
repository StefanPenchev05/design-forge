import { useRef, useState, type FormEvent, type Ref } from "react";
import { createRoot } from "react-dom/client";
import { parseDate, type CalendarDate } from "@internationalized/date";
import {
  Button, DateField, DateInput, DateSegment, FieldError, I18nProvider, Input,
  Label, ListBox, ListBoxItem, Popover, Select, SelectValue, Text, TextField,
  type Key, type TextFieldProps,
} from "react-aria-components";
import "./pickup.css";

type PickupFieldProps = Pick<TextFieldProps, "name" | "value" | "onChange" | "isRequired" | "autoComplete" | "maxLength"> & {
  label: string;
  hint: string;
  error?: string;
  ref?: Ref<HTMLInputElement>;
};

function PickupField({ label, hint, error, ref, ...field }: PickupFieldProps) {
  return (
    <TextField {...field} validationBehavior="aria" isInvalid={Boolean(error)}>
      <Label>{label}</Label>
      <Input ref={ref} />
      <Text slot="description">{hint}</Text>
      <FieldError>{error}</FieldError>
    </TextField>
  );
}

const desks = [
  { id: "bindery", name: "Bindery counter" },
  { id: "edition", name: "Edition room" },
];

function PickupPlan() {
  const [name, setName] = useState("");
  const [reference, setReference] = useState("");
  const [desk, setDesk] = useState<Key | null>("bindery");
  const [date, setDate] = useState<CalendarDate | null>(parseDate("2026-12-10"));
  const [attempted, setAttempted] = useState(false);
  const [dateError, setDateError] = useState(false);
  const [summary, setSummary] = useState("");
  const nameInput = useRef<HTMLInputElement>(null);
  const daySegment = useRef<HTMLSpanElement>(null);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    const pickupDate = new FormData(event.currentTarget).get("pickupDate");
    setDateError(!pickupDate);
    if (!name.trim()) {
      nameInput.current?.focus();
      return;
    }
    if (!pickupDate) {
      daySegment.current?.focus();
      return;
    }
    const deskName = desks.find((item) => item.id === desk)?.name;
    setSummary([name.trim(), reference.trim(), deskName, pickupDate].filter(Boolean).join(" · "));
  }

  return (
    <I18nProvider locale="en-GB">
      <h1>Plan a print pickup</h1>
      <form noValidate onSubmit={save}>
        <PickupField label="Collector name" hint="Use the name on the order." name="collector"
          value={name} onChange={setName} autoComplete="name" isRequired ref={nameInput}
          error={attempted && !name.trim() ? "Enter the collector’s name." : undefined} />
        <PickupField label="Order reference" hint="Optional. Up to 16 characters." name="reference"
          value={reference} onChange={setReference} maxLength={16} />
        <div className="schedule">
          <Select value={desk} onChange={setDesk}>
            <Label>Collection desk</Label>
            <Button><SelectValue /><span aria-hidden="true"> ▾</span></Button>
            <Popover>
              <ListBox items={desks}>
                {(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
              </ListBox>
            </Popover>
          </Select>
          <DateField value={date} onChange={setDate} isRequired validationBehavior="aria" isInvalid={dateError}>
            {({ state }) => {
              // A partial edit can still have a previously committed CalendarDate.
              const incomplete = state.segments.some((part) => part.isEditable && part.isPlaceholder);
              return (
                <>
                  <input type="hidden" name="pickupDate" value={incomplete ? "" : date?.toString() ?? ""} />
                  <Label>Pickup date</Label>
                  <DateInput>
                    {(segment) => <DateSegment segment={segment} ref={segment.type === "day" ? daySegment : undefined} />}
                  </DateInput>
                  <FieldError>Enter a complete pickup date.</FieldError>
                </>
              );
            }}
          </DateField>
        </div>
        <Button type="submit" className="save">Save plan</Button>
      </form>
      <output aria-live="polite">{summary && `Saved for this visit: ${summary}`}</output>
    </I18nProvider>
  );
}

createRoot(document.getElementById("root")!).render(<PickupPlan />);
