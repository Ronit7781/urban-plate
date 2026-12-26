"use client";
import { useState } from "react";
import {
  useForm,
  type UseFormRegisterReturn,
  type FieldError,
} from "react-hook-form";
import { restaurant } from "@/config/restaurant";
import { useCart } from "@/lib/cart";
import { orderMessage, waLink, type Order } from "@/lib/whatsapp";
import { CartLines } from "./Ordering";
function Field({
  label,
  reg,
  error,
  area,
  type = "text",
}: {
  label: string;
  reg: UseFormRegisterReturn;
  error?: FieldError;
  area?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      {label}
      {area ? (
        <textarea {...reg} rows={3} className="field" aria-invalid={!!error} />
      ) : (
        <input {...reg} type={type} className="field" aria-invalid={!!error} />
      )}
      {error && (
        <span role="alert" className="text-sm text-clay">
          {error.message}
        </span>
      )}
    </label>
  );
}
const req = (what: string) => ({
  required: `Enter your ${what}`,
  validate: (v?: string) => !!v?.trim() || `Enter your ${what}`,
});
const phone = {
  required: "Enter your phone number",
  pattern: {
    value: /^\+?[\d\s-]{10,15}$/,
    message: "Enter a valid phone number",
  },
};
type Msg = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};
export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Msg>();
  const [status, setStatus] = useState("");
  const send = (m: Msg) => {
    const body = `${m.message}\n\n${m.name}\n${m.phone}\n${m.email}`;
    window.location.href = `mailto:${restaurant.email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should now open. Press send there to reach us.");
    reset();
  };
  return (
    <form
      noValidate
      onSubmit={handleSubmit(send, () =>
        setStatus("Please fix the highlighted fields."),
      )}
      className="space-y-4"
    >
      <Field
        label="Name"
        reg={register("name", req("name"))}
        error={errors.name}
      />
      <Field
        label="Email"
        type="email"
        reg={register("email", {
          required: "Enter your email",
          pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
        })}
        error={errors.email}
      />
      <Field
        label="Phone"
        type="tel"
        reg={register("phone", phone)}
        error={errors.phone}
      />
      <Field
        label="Subject"
        reg={register("subject", req("subject"))}
        error={errors.subject}
      />
      <Field
        label="Message"
        area
        reg={register("message", req("message"))}
        error={errors.message}
      />
      <button className="btn">Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
export function OrderForm() {
  const { lines } = useCart();
  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Order>({
    defaultValues: { mode: "Delivery" },
    shouldUnregister: true,
  });
  const send = (o: Order) => {
    if (!lines.length) return setStatus("Add at least one dish first.");
    window.open(
      waLink(restaurant.whatsapp, orderMessage(o, lines)),
      "_blank",
      "noopener",
    );
    setStatus("WhatsApp is opening. Press send to place your order.");
  };
  return (
    <section className="wrap grid gap-12 pb-24 md:grid-cols-2">
      <div>
        <h2 className="text-3xl">Your order</h2>
        <CartLines />
      </div>
      <form noValidate onSubmit={handleSubmit(send)} className="space-y-4">
        <h2 className="text-3xl">Your details</h2>
        <fieldset className="flex gap-6">
          <legend className="sr-only">Order type</legend>
          {["Delivery", "Pickup"].map((m) => (
            <label key={m} className="flex min-h-11 items-center gap-2">
              <input type="radio" value={m} {...register("mode")} />
              {m}
            </label>
          ))}
        </fieldset>
        <Field
          label="Name"
          reg={register("name", req("name"))}
          error={errors.name}
        />
        <Field
          label="Phone"
          type="tel"
          reg={register("phone", phone)}
          error={errors.phone}
        />
        {watch("mode") === "Delivery" && (
          <Field
            label="Delivery address"
            area
            reg={register("address", req("address"))}
            error={errors.address}
          />
        )}
        <Field label="Special instructions" area reg={register("notes")} />
        <p className="text-sm">
          Your order is sent as a WhatsApp message. Nothing is charged here; the
          restaurant confirms your order and payment in the chat.
        </p>
        <button className="btn w-full">Send order on WhatsApp</button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
