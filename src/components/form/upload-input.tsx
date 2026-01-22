import type { ChangeEvent } from "react";

interface Props {
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  url:string;
}

export default function UploadInput({ onChange,url='' }: Props) {
  return (
    <div className="mb-4">
      <p className="mb-4 text-xl">Upload Avatar</p>
      <div className="border-3 border-dashed py-4 px-3 w-full border-Neutral-0 text-center bg-gray-900 hover:bg-gray-700 cursor-pointer mb-2">
        <div className="bg-neutral-700 size-[50px] grid place-content-center rounded-xl border-2 border-Neutral-500 mb-2 mx-auto  overflow-hidden">
          <img src={url} />
        </div>
        <input
          type="file"
          className="relative inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={onChange}
        />
        <span className="text-gray-500">Drag and drop or click to upload</span>
      </div>

      <div className="flex gap-2">
        <img src="/assets/images/icon-info.svg" />
        <p className="text-sm">
          Upload your photo (JPG or PNG, max size: 500KB).
        </p>
      </div>
    </div>
  );
}
