import { createSignal, For, Show } from "solid-js";

interface DropdownProps {
  placeholder?: string;
  options: string[];
  onSelect?: (value: string) => void;
}

export default function Dropdown(props: DropdownProps) {
  const [open, setOpen] = createSignal(false);
  const [selected, setSelected] = createSignal("");

  function choose(value: string) {
    setSelected(value);
    setOpen(false);
    props.onSelect?.(value);
  }

  return (
    <div class="relative">
      <div
        class="border border-gray-300 rounded-lg w-full p-1 bg-white cursor-pointer flex justify-between items-center"
        onClick={() => setOpen(!open())}
      >
        <span class="text-gray-700 text-sm">
          {selected() || props.placeholder}
        </span>

        <span class="text-xl">
          {open() ? "▲" : "▼"}
        </span>
      </div>

      <Show when={open()}>
        <div class="absolute left-0 right-0 mt-1 bg-white shadow-lg rounded-xl p-4 z-10">
          <For each={props.options}>
            {(option) => (
              <div
                class="py-2 font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 rounded-md text-sm"
                onClick={() => choose(option)}
              >
                {option}
              </div>
            )}
          </For>
        </div>
      </Show>
    </div>
  );
}

