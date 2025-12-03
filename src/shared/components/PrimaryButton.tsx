import { type JSX } from "solid-js";

interface PrimaryButtonProps {
    text: string;
    onClick: () => void;
    startIcon?: JSX.Element;
    startIconClass?: string;
    endIcon?: JSX.Element;
    endIconClass?: string;
    class?: string;
    type? :"button" | "submit";
}

const PrimaryButton = (props:PrimaryButtonProps) => {
    return (
        <button 
            class={`${props.class} cursor-pointer`} 
            onClick={props.onClick}
            type={props.type}
        >
            {props.startIcon && <span class={`${props.startIconClass}`}>{props.startIcon}</span>}
            {props.text}
            {props.endIcon && <span class={`${props.endIconClass}`}>{props.endIcon}</span>}
        </button>
    );
}

export default PrimaryButton;