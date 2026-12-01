import {
  DELIVERY_LABELS,
  DELIVERY_METHODS,
  isDeliveryMethod,
  type CheckoutProps,
} from "../types/deliveryMethods";

type DeliverySelectorProps = Pick<CheckoutProps, "deliveryMethod" | "onDeliveryChange">;

export default function DeliverySelector({
  deliveryMethod,
  onDeliveryChange,
}: DeliverySelectorProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (isDeliveryMethod(value)) {
      onDeliveryChange(value);
    }
  };

  return (
    <select
      value={deliveryMethod}
      onChange={handleChange}
      className="w-full rounded border border-gray-300 p-2"
    >
      {DELIVERY_METHODS.map((method) => (
        <option key={method} value={method}>
          {DELIVERY_LABELS[method]}
        </option>
      ))}
    </select>
  );
}