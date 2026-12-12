"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useCartStore } from "@/store/useCartStore";
import { useCheckoutStore } from "@/store/useCheckoutStore";
import { PaymentMethod, ShippingInfo } from "@/types/general-types";
import { PAYMENT_METHODS } from "@/lib/pricing";
import { Card } from "@/components/checkout/CheckoutLayout";
import CheckoutSummary from "@/components/checkout/CheckoutSummary";
import { colors } from "@/theme/theme";

const emptyShipping: ShippingInfo = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
};

type Errors = Partial<Record<keyof ShippingInfo, string>>;

function validate(values: ShippingInfo): Errors {
  const errors: Errors = {};
  (Object.keys(values) as (keyof ShippingInfo)[]).forEach((key) => {
    if (!values[key].trim()) errors[key] = "Required";
  });
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter a valid email";
  if (values.phone && !/^[+\d][\d\s-]{5,}$/.test(values.phone)) errors.phone = "Enter a valid phone number";
  return errors;
}

export default function CheckoutForm() {
  const router = useRouter();
  const cart = useCartStore((state) => state.cart);
  const savedShipping = useCheckoutStore((state) => state.shipping);
  const savedPayment = useCheckoutStore((state) => state.paymentMethod);
  const saveCheckout = useCheckoutStore((state) => state.saveCheckout);

  // Pre-fill with what the user typed last time
  const [values, setValues] = useState<ShippingInfo>(savedShipping ?? emptyShipping);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(savedPayment);
  const [errors, setErrors] = useState<Errors>({});

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear the error once the user starts fixing the field
    if (errors[name as keyof ShippingInfo]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    saveCheckout(values, paymentMethod);
    router.push("/place-order");
  };

  // Small helper so each TextField below stays short
  const field = (name: keyof ShippingInfo, label: string, extra: object = {}) => ({
    name,
    label,
    value: values[name],
    onChange: handleChange,
    error: Boolean(errors[name]),
    helperText: errors[name],
    fullWidth: true,
    ...extra,
  });

  return (
    <Box
      component="form"
      noValidate
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "stretch", md: "flex-start" },
        gap: 3,
      }}
    >
      <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
        <Card>
          <Typography sx={{ fontSize: "1.25rem", fontWeight: 600, mb: 2.5 }}>Contact</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
            <TextField {...field("fullName", "Full name", { autoComplete: "name", sx: { gridColumn: "1 / -1" } })} />
            <TextField {...field("email", "Email", { type: "email", autoComplete: "email" })} />
            <TextField {...field("phone", "Phone", { type: "tel", autoComplete: "tel" })} />
          </Box>
        </Card>

        <Card>
          <Typography sx={{ fontSize: "1.25rem", fontWeight: 600, mb: 2.5 }}>Shipping address</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
            <TextField {...field("address", "Street address", { autoComplete: "street-address", sx: { gridColumn: "1 / -1" } })} />
            <TextField {...field("city", "City", { autoComplete: "address-level2" })} />
            <TextField {...field("postalCode", "Postal code", { autoComplete: "postal-code" })} />
            <TextField {...field("country", "Country", { autoComplete: "country-name", sx: { gridColumn: "1 / -1" } })} />
          </Box>
        </Card>

        <Card>
          <Typography sx={{ fontSize: "1.25rem", fontWeight: 600, mb: 2 }}>Payment method</Typography>
          <RadioGroup
            name="paymentMethod"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            sx={{ gap: 1.5 }}
          >
            {(Object.keys(PAYMENT_METHODS) as PaymentMethod[]).map((method) => (
              <FormControlLabel
                key={method}
                value={method}
                control={<Radio />}
                label={
                  <Box>
                    <Typography sx={{ fontWeight: 500 }}>{PAYMENT_METHODS[method].label}</Typography>
                    <Typography sx={{ fontSize: "0.9rem", color: colors.muted }}>
                      {PAYMENT_METHODS[method].description}
                    </Typography>
                  </Box>
                }
                sx={{
                  m: 0,
                  p: 1.5,
                  alignItems: "flex-start",
                  border: `1px solid ${paymentMethod === method ? colors.ink : colors.border}`,
                  borderRadius: "14px",
                  "& .MuiRadio-root": { mt: -0.75 },
                }}
              />
            ))}
          </RadioGroup>
        </Card>
      </Box>

      <CheckoutSummary items={cart}>
        <Button type="submit" variant="contained" size="large" fullWidth endIcon={<ArrowForwardIcon />} sx={{ mt: 3, py: 1.5 }}>
          Review order
        </Button>
      </CheckoutSummary>
    </Box>
  );
}
