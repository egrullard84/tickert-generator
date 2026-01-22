import { useUserStore } from "../../store/store";

export default function Congrats() {
 
  const store = useUserStore();
 
  const { fullName, email } = store;
  const firstName = fullName.split(" ")[0];
  const lastName = fullName.split(" ")[1];
 
  return (
    <>
      <p className="text-[30px]/8 text-center font-extrabold mb-6">
        Congrats,
        <span className="bg-linear-to-r from-Orange-500 to-Neutral-0 bg-clip-text text-transparent">
          {" "}
          {firstName}
        </span>
        <span className="bg-linear-to-r from-Orange-500 to-Neutral-0 bg-clip-text text-transparent">
          {" "}
          {lastName}!{" "}
        </span>{" "}
        Your ticket is ready.
      </p>
      <p className="text-[19px] text-center text-neutral-300 mb-20">
        We've emailed your ticket to{" "}
        <span className="text-Orange-500">{email}</span> and will send updates
        in the run up to the event.
      </p>
    </>
  );
}
