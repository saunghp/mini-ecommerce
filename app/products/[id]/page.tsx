"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Box, Button, Container, IconButton, Rating, Skeleton, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import { useProduct } from "@/hooks/useProduct";
import { useCartStore } from "@/store/useCartStore";
import { Card, EmptyState } from "@/components/checkout/CheckoutLayout";
import { ProductDetails } from "@/types/general-types";
import { formatPrice } from "@/lib/pricing";
import { colors } from "@/theme/theme";

function BackLink() {
  return (
    <Button
      component={Link}
      href="/"
      startIcon={<ChevronLeftIcon />}
      sx={{ color: colors.muted, fontWeight: 400, px: 1, ml: -1, mb: 2, "&:hover": { color: colors.ink, bgcolor: "transparent" } }}
    >
      Back to products
    </Button>
  );
}

// Big image + clickable thumbnails underneath
function Gallery({ product }: { product: ProductDetails }) {
  const images = product.images?.length ? product.images : [product.thumbnail];
  const [selected, setSelected] = useState(0);

  return (
    <Box>
      <Box sx={{ position: "relative", aspectRatio: "1 / 1", bgcolor: colors.imageBg, borderRadius: "20px", overflow: "hidden" }}>
        <Image
          src={images[selected]}
          alt={product.title}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 50vw"
          style={{ objectFit: "contain", padding: "10%" }}
        />
      </Box>
      {images.length > 1 && (
        <Box sx={{ display: "flex", gap: 1.5, mt: 1.5, flexWrap: "wrap" }}>
          {images.map((src, index) => (
            <Box
              component="button"
              key={src}
              type="button"
              aria-label={`Show image ${index + 1}`}
              onClick={() => setSelected(index)}
              sx={{
                position: "relative",
                width: 72,
                height: 72,
                p: 0,
                cursor: "pointer",
                bgcolor: colors.imageBg,
                borderRadius: "12px",
                overflow: "hidden",
                border: `2px solid ${index === selected ? colors.ink : "transparent"}`,
              }}
            >
              <Image src={src} alt="" fill sizes="72px" style={{ objectFit: "contain", padding: "10%" }} />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

function ProductInfo({ product }: { product: ProductDetails }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const openCart = useCartStore((state) => state.openCart);
  const [quantity, setQuantity] = useState(1);

  const inStock = product.stock > 0;
  const maxQuantity = Math.min(product.stock, 99);

  const handleAddToCart = () => {
    // Only keep the fields the cart needs, not the whole product (reviews, images...)
    const { id, title, price, thumbnail, category } = product;
    addToCart({ id, title, price, thumbnail, category }, quantity);
    openCart();
  };

  const infoRows = [
    { icon: <LocalShippingOutlinedIcon />, text: product.shippingInformation },
    { icon: <VerifiedOutlinedIcon />, text: product.warrantyInformation },
    { icon: <ReplayOutlinedIcon />, text: product.returnPolicy },
  ].filter((row) => row.text);

  return (
    <Box>
      <Typography sx={{ fontSize: "0.8rem", letterSpacing: "0.12em", textTransform: "uppercase", color: colors.muted }}>
        {product.brand ? `${product.brand} · ` : ""}
        {product.category}
      </Typography>
      <Typography component="h1" sx={{ fontSize: { xs: "2rem", md: "2.6rem" }, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.15, mt: 1 }}>
        {product.title}
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1.5 }}>
        <Rating value={product.rating} precision={0.5} readOnly size="small" />
        <Typography sx={{ color: colors.muted, fontSize: "0.95rem" }}>
          {product.rating.toFixed(1)} · {product.reviews?.length ?? 0} reviews
        </Typography>
      </Box>

      <Typography sx={{ fontSize: "2rem", fontWeight: 700, mt: 2.5 }}>{formatPrice(product.price)}</Typography>

      <Typography sx={{ color: colors.muted, lineHeight: 1.7, mt: 2 }}>{product.description}</Typography>

      <Typography sx={{ mt: 2.5, fontWeight: 500, color: inStock ? "success.main" : "error.main" }}>
        {inStock ? `${product.availabilityStatus} · ${product.stock} left` : "Out of stock"}
      </Typography>

      {/* Quantity + Add to cart */}
      <Box sx={{ display: "flex", gap: 2, mt: 3, flexWrap: "wrap" }}>
        <Box sx={{ display: "inline-flex", alignItems: "center", border: `1px solid ${colors.border}`, borderRadius: 999, bgcolor: colors.paper, p: 0.5 }}>
          <IconButton aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((q) => q - 1)} sx={{ color: colors.ink }}>
            <RemoveIcon fontSize="small" />
          </IconButton>
          <Typography sx={{ minWidth: 36, textAlign: "center", fontSize: "1.1rem" }} aria-live="polite">
            {quantity}
          </Typography>
          <IconButton
            aria-label="Increase quantity"
            disabled={!inStock || quantity >= maxQuantity}
            onClick={() => setQuantity((q) => q + 1)}
            sx={{ color: colors.ink }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
        <Button variant="contained" size="large" disabled={!inStock} onClick={handleAddToCart} sx={{ flex: 1, minWidth: 180, py: 1.4 }}>
          Add to cart
        </Button>
      </Box>

      {infoRows.length > 0 && (
        <Card sx={{ mt: 3, p: { xs: 2.5, md: 2.5 }, display: "flex", flexDirection: "column", gap: 1.5 }}>
          {infoRows.map((row) => (
            <Box key={row.text} sx={{ display: "flex", alignItems: "center", gap: 1.5, color: colors.muted }}>
              {row.icon}
              <Typography>{row.text}</Typography>
            </Box>
          ))}
        </Card>
      )}
    </Box>
  );
}

function Reviews({ product }: { product: ProductDetails }) {
  if (!product.reviews?.length) return null;
  return (
    <Box sx={{ mt: { xs: 6, md: 8 } }}>
      <Typography component="h2" sx={{ fontSize: "1.6rem", fontWeight: 700, letterSpacing: "-0.02em", mb: 2.5 }}>
        Reviews
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
        {product.reviews.map((review, index) => (
          <Card key={index}>
            <Rating value={review.rating} readOnly size="small" />
            <Typography sx={{ mt: 1, mb: 2 }}>{review.comment}</Typography>
            <Typography sx={{ fontWeight: 600, fontSize: "0.95rem" }}>{review.reviewerName}</Typography>
            <Typography sx={{ color: colors.muted, fontSize: "0.85rem" }}>
              {new Date(review.date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
            </Typography>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError } = useProduct(id);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <BackLink />

      {isLoading ? (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 3, md: 6 } }}>
          <Skeleton variant="rounded" sx={{ aspectRatio: "1 / 1", height: "auto", borderRadius: "20px" }} />
          <Box>
            <Skeleton width="30%" />
            <Skeleton height={60} />
            <Skeleton width="40%" />
            <Skeleton variant="rounded" height={120} sx={{ mt: 3 }} />
          </Box>
        </Box>
      ) : isError || !product ? (
        <EmptyState message="We couldn't find that product." href="/" action="Back to products" />
      ) : (
        <>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "start" }}>
            <Gallery product={product} />
            <ProductInfo product={product} />
          </Box>
          <Reviews product={product} />
        </>
      )}
    </Container>
  );
}
