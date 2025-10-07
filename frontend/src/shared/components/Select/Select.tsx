import type {
  SelectItemProps,
  SelectProps as RadixSelectProps,
} from '@radix-ui/react-select';
import { Select as RadixSelect } from 'radix-ui';
import { ChevronDownIcon } from '@/shared';
import styles from './styles.module.css';

interface SelectProps extends RadixSelectProps {
  options: {
    label: string;
    value: string;
  }[];
  placeholder?: string;
  label?: string;
}

export function SelectItem({ children, ...props }: SelectItemProps) {
  return (
    <RadixSelect.Item
      className="outline-none rounded-md text-left w-full p-2 hover:bg-gray-100 cursor-pointer data-[highlighted]:bg-gray-100 text-[14px]"
      {...props}
    >
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
    </RadixSelect.Item>
  );
}

export function Select({ options, placeholder, label, ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-[14px]">{label}</label>}
      <RadixSelect.Root {...props}>
        <RadixSelect.Trigger className="outline-none cursor-pointer border border-gray-300 rounded-md p-2 flex items-center justify-between w-full text-[14px] h-[39px]">
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon>
            <ChevronDownIcon className="size-8" />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content
            position="popper"
            className="mt-1 overflow-hidden bg-white rounded-md border border-gray-200"
            style={{ minWidth: 'var(--radix-select-trigger-width)' }}
          >
            <RadixSelect.ScrollUpButton>
              <ChevronDownIcon className="rotate-180" />
            </RadixSelect.ScrollUpButton>
            <RadixSelect.Viewport className="p-2 w-full">
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </RadixSelect.Viewport>
            <RadixSelect.ScrollDownButton className={styles.SelectScrollButton}>
              <ChevronDownIcon />
            </RadixSelect.ScrollDownButton>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </div>
  );
}
