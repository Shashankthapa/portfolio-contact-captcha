"use client";

import { useFormStatus } from "react-dom";

const FormButton = () => {
  const { pending } = useFormStatus();

  return (
    <button
      className={`w-full py-2 px-4 bg-blue-700 text-white font-semibold rounded-md hover:bg-blue-700 transition`}
      disabled={pending}
    >
      {pending ? "Sending..." : "Send Message"}
    </button>
  );
};

export default FormButton;
