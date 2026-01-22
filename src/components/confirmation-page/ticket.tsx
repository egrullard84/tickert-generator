import { useUserStore } from "../../store/store";

export default function Ticket() {
  const store = useUserStore();
  const { fullName, githubUser, url } = store;
  return (
    <div className="relative h-40 w-85.5 flex flex-col justify-between p-4 bg-contain bg-no-repeat bg-[url(/assets/images/pattern-ticket.svg)] mx-auto ">
      <div>
        <img src="/assets/images/logo-full.svg" />
        <p>Jan 31, 2025 / Austin, TX</p>
      </div>

      <div className="flex gap-3">
        <img src={url} className="size-11.25 rounded-lg" />

        <div>
          <p className="text-xl font-medium">{fullName}</p>
          <div className="flex">
            <img src="/assets/images/icon-github.svg" />
            <p>@{githubUser}</p>
          </div>
        </div>
      </div>
      <p className="text-2xl absolute top-1/2 right-0 transform -translate-y-1.5 rotate-90 text-neutral-500">
        #48548
      </p>
    </div>
  );
}
