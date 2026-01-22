import { useForm, type SubmitHandler } from "react-hook-form";
import Button from "./button";
import TextInput from "./text-input";
import UploadInput from "./upload-input";
import { useTicket } from "../../hooks/use-ticket";
import { useUserStore } from "../../store/store";
import { useState, type ChangeEvent } from "react";

type Inputs = {
  fullName: string;
  email: string;
  githubUser: string;
};
export default function Form() {
  const [imageUrl, setImageUrl] = useState("");
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<Inputs>();

  const { setShowTicket } = useTicket();
  const store = useUserStore();

  const sendForm: SubmitHandler<Inputs> = (data: Inputs) => {
    setShowTicket(true);
    const { fullName, email, githubUser } = data;
    store.setUser({
      fullName,
      email,
      githubUser,
      url: imageUrl,
    });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
    }
  };

  return (
  <form className="pb-25" onSubmit={handleSubmit(sendForm)}>
  <UploadInput url={imageUrl} onChange={handleChange} />
  <div className="flex flex-col gap-4">
    <TextInput
      label="Full Name"
      placeholder="Enmanuel Grullard"
      errorMessage={errors.fullName?.message}
      {...register("fullName", {
        required: "Full name is required",
      })}
    />

    <TextInput
      type="email"
      label="Email Address"
      placeholder="example@email.com"
      errorMessage={errors.email?.message}
      {...register("email", {
        required: "Email address is required",
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Invalid email address",
        },
      })}
    />

    <TextInput
      label="GitHub Username"
      placeholder="@yourusername"
      {...register("githubUser")}
    />

    <Button />
  </div>
</form>


  );
}
