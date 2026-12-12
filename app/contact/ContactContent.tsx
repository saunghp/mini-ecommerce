"use client";

import React, { useState } from "react";
import {
  Alert,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { Card } from "@/components/checkout/CheckoutLayout";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, formatPrice } from "@/lib/pricing";
import { SITE } from "@/lib/site";
import { colors } from "@/theme/theme";

const contactItems = [
  { icon: <MailOutlineIcon />, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: <PhoneOutlinedIcon />, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/[^\d+]/g, "")}` },
  { icon: <ScheduleOutlinedIcon />, label: "Hours", value: SITE.hours },
];

const faqs = [
  {
    q: "How much is shipping?",
    a: `Shipping is ${formatPrice(SHIPPING_FEE)}, and free on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}. Delivery times are shown on each product page.`,
  },
  {
    q: "How can I pay?",
    a: "You can pay by card through Stripe's secure checkout, or choose cash on delivery and pay when your order arrives.",
  },
  {
    q: "Can I return a product?",
    a: "Return policies depend on the product. You'll find the return policy and warranty on each product page before you buy.",
  },
];

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
type Errors = Partial<Record<keyof FormValues, string>>;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Required";
  if (!values.email.trim()) errors.email = "Required";
  else if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter a valid email";
  if (!values.message.trim()) errors.message = "Required";
  return errors;
}

const emptyForm: FormValues = { name: "", email: "", subject: "", message: "" };

// Demo only: the form is validated, but the message isn't sent anywhere.
function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
    if (errors[name as keyof FormValues]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setValues(emptyForm);
    setSubmitted(true);
  };

  const field = (name: keyof FormValues, label: string, extra: object = {}) => ({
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
    <Card>
      <Typography component="h2" sx={{ fontSize: "1.4rem", fontWeight: 600, mb: 0.5 }}>
        Send us a message
      </Typography>
      <Alert severity="info" sx={{ mb: 3, borderRadius: "12px" }}>
        This form is for demo purposes only. Messages are not sent anywhere.
      </Alert>

      <Box component="form" noValidate onSubmit={handleSubmit} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
        <TextField {...field("name", "Name", { autoComplete: "name" })} />
        <TextField {...field("email", "Email", { type: "email", autoComplete: "email" })} />
        <TextField {...field("subject", "Subject (optional)", { sx: { gridColumn: "1 / -1" } })} />
        <TextField {...field("message", "Message", { multiline: true, minRows: 5, sx: { gridColumn: "1 / -1" } })} />
        <Button
          type="submit"
          variant="contained"
          size="large"
          endIcon={<SendOutlinedIcon />}
          sx={{ gridColumn: "1 / -1", justifySelf: { sm: "start" }, px: 4, py: 1.4 }}
        >
          Send message
        </Button>
        {submitted && (
          <Alert severity="success" sx={{ gridColumn: "1 / -1", borderRadius: "12px" }}>
            Demo only: your message passed validation but was not sent.
          </Alert>
        )}
      </Box>
    </Card>
  );
}

export default function ContactContent() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      {/* Header */}
      <Box sx={{ maxWidth: 680, mb: { xs: 4, md: 6 } }}>
        <Typography sx={{ fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", color: colors.accent, fontWeight: 600 }}>
          Contact
        </Typography>
        <Typography
          component="h1"
          sx={{ fontSize: { xs: "2.5rem", md: "3.5rem" }, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1, mt: 1.5 }}
        >
          We&apos;re here to help.
        </Typography>
        <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, color: colors.muted, lineHeight: 1.7, mt: 2 }}>
          Questions about an order, a product or payment? Send us a message or reach us directly.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.5fr 1fr" },
          gap: 3,
          alignItems: "start",
        }}
      >
        <ContactForm />

        {/* Direct contact details */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {contactItems.map((item) => (
            <Card key={item.label} sx={{ display: "flex", alignItems: "center", gap: 2, p: { xs: 2.5, md: 2.5 } }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  flexShrink: 0,
                  borderRadius: "50%",
                  bgcolor: colors.imageBg,
                  color: colors.accent,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                {item.icon}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontSize: "0.85rem", color: colors.muted }}>{item.label}</Typography>
                {item.href ? (
                  <Typography
                    component="a"
                    href={item.href}
                    sx={{ fontWeight: 500, color: colors.ink, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
                  >
                    {item.value}
                  </Typography>
                ) : (
                  <Typography sx={{ fontWeight: 500 }}>{item.value}</Typography>
                )}
              </Box>
            </Card>
          ))}
        </Box>
      </Box>

      {/* FAQ */}
      <Box sx={{ mt: { xs: 6, md: 10 }, maxWidth: 820 }}>
        <Typography component="h2" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, fontWeight: 700, letterSpacing: "-0.02em", mb: 3 }}>
          Frequently asked questions
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {faqs.map((faq) => (
            <Accordion
              key={faq.q}
              disableGutters
              elevation={0}
              sx={{
                bgcolor: colors.paper,
                border: `1px solid ${colors.border}`,
                borderRadius: "16px !important",
                "&::before": { display: "none" },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ px: 3, py: 0.5 }}>
                <Typography sx={{ fontWeight: 500, fontSize: "1.05rem" }}>{faq.q}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, pb: 2.5, pt: 0 }}>
                <Typography sx={{ color: colors.muted, lineHeight: 1.7 }}>{faq.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
