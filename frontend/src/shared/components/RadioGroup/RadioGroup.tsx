import { Radio } from '../Radio';

interface RadioGroupProps {
  items: {
    label: string;
    value: string;
  }[];
  groupName: string;
  onChange: (value: string) => void;
}

export function RadioGroup({ items, groupName, onChange }: RadioGroupProps) {
  return (
    <div className="flex gap-4">
      {items.map((item) => (
        <Radio
          onChange={(e) => onChange(e.target.value)}
          name={groupName}
          key={item.value}
          label={item.label}
          value={item.value}
        />
      ))}
    </div>
  );
}
