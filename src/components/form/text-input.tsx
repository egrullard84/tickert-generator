import IconInfo from "../../assets/icon-info";

interface Props {
  label: string;
  placeholder: string;
  isError?: boolean;
  errorMessage?: string;
  type?: "text" | "email";
}

export default function TextInput({
  label,
  placeholder,
  type = "text",
  errorMessage="",
  ...rest
}: Props) {
  return (
    <div className="flex flex-col">
      <label htmlFor={label} className="mb-3 text-xl">
        {label}
      </label>
      <input
        {...rest}
        id={label}
        type="text"
        placeholder={placeholder}
        className="border border-neutral-300 rounded-xl h-11.5 px-4"
      />
      {errorMessage !== '' && (
        <p className="text-Orange-500 flex gap-1 items-center">
          <IconInfo/>
          {errorMessage}</p>
      ) }
    </div>
  );
}
