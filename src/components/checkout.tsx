import { useState } from "react";
import { DELIVERY_FEES, type DeliveryMethod } from "../types/deliveryMethods";
import DeliverySelector from "./deliverySelector";

const formatRWF = (amount: number): string => `${amount.toLocaleString("en-US")} RWF`;

export default function Checkout() {
  const [orderAmount, setOrderAmount] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("standard");

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOrderAmount(Math.max(0, Number(e.target.value) || 0));
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuantity(Math.max(1, Math.floor(Number(e.target.value)) || 1));
  };

  // Derived values: computed during render, not stored in state.
  const deliveryFee = DELIVERY_FEES[deliveryMethod];
  const finalAmount = orderAmount * quantity + deliveryFee;

  return (
    <div className="mx-auto mt-10 max-w-md space-y-4 rounded-lg border p-6">
      <h1 className="text-xl font-bold">Checkout</h1>

      <label className="block">
        <span className="text-sm">Order price (RWF)</span>
        <input
          type="number"
          min={0}
          value={orderAmount}
          onChange={handleAmountChange}
          className="mt-1 w-full rounded border border-gray-300 p-2"
        />
      </label>

      <label className="block">
        <span className="text-sm">Quantity</span>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={handleQuantityChange}
          className="mt-1 w-full rounded border border-gray-300 p-2"
        />
      </label>

      <div>
        <span className="text-sm">Delivery method</span>
        <DeliverySelector
          deliveryMethod={deliveryMethod}
          onDeliveryChange={setDeliveryMethod}
        />
      </div>

      <div className="space-y-1 border-t pt-4">
        <p>Delivery fee: {formatRWF(deliveryFee)}</p>
        <p className="text-lg font-semibold">Final amount: {formatRWF(finalAmount)}</p>
      </div>
    </div>
  );
}