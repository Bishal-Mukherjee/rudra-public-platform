import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

export interface SearchSelectOption {
  label: string
  value: string
}

export interface SearchSelectProps {
  options: SearchSelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  invalid?: boolean
  id?: string
}

export function SearchSelect({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  invalid,
  id,
}: SearchSelectProps) {
  const selected = options.find((option) => option.value === value) ?? null

  return (
    <Combobox
      items={options}
      value={selected}
      onValueChange={(item) => onChange(item?.value ?? "")}
      isItemEqualToValue={(a, b) => a.value === b.value}
      disabled={options.length === 0}
    >
      <ComboboxInput
        id={id}
        placeholder={placeholder}
        aria-invalid={invalid || undefined}
        showClear={!!selected}
        className="h-9 rounded-lg bg-[#E8E7E7]/40"
        disabled={options.length === 0}
      />
      <ComboboxContent>
        <ComboboxEmpty>No results found</ComboboxEmpty>
        <ComboboxList>
          {(item: SearchSelectOption) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
