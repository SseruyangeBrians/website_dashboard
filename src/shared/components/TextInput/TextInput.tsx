import type { JSX } from "solid-js";

interface TextInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onInput?: JSX.EventHandler<HTMLInputElement, InputEvent>;
}

export default function TextInput(props: TextInputProps) {
  return (
    <div class="mb-4">
      {props.label && (
        <label class="font-semibold text-[#797979] text-sm">{props.label}</label>
      )}

      <input
        type="text"
        class="input input-bordered border-gray-300 w-full bg-white mt-2 input-sm rounded-sm"
        placeholder={props.placeholder}
        value={props.value || ""}
        onInput={props.onInput}
      />
    </div>
  );
}
