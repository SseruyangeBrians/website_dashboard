interface LabelProps {
  text: string;
}

function Label(props: LabelProps) {
  return (
    <label class="font-semibold text-gray-700">
      {props.text}
    </label>
  );
}

export default Label;