import { Link } from "react-router-dom";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import PaymentIcon from "@mui/icons-material/Payment";
import Modal from "@mui/material/Modal";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import { useCart } from "../hooks/useCart";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
  },
}));

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 900,
  maxHeight: 700,
  bgcolor: "background.paper",
  border: "1px solid #ccc",
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
};

export default function Header(props) {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const { cartData, addToCart, decrease, removeFromCart, clearCart } =
    useCart();

  const totalPrice = cartData.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <div className="py-[22px] px-[30px] shadow-md flex items-center justify-between">
        <div onClick={handleOpen}>
          <IconButton aria-label="cart">
            <StyledBadge
              badgeContent={Object.keys(cartData).length}
              color="secondary"
            >
              <ShoppingCartIcon />
            </StyledBadge>
          </IconButton>
        </div>

        <Link to="/">
          <img src="./headerLogo.svg" alt="" />
        </Link>

        <div className="flex items-center gap-2">
          <Link to="/product">
            <span className="text-neutral-600 hover:text-black">Product</span>
          </Link>
          <Link to="/">
            <span className="text-neutral-600 hover:text-black">Home</span>
          </Link>
        </div>
      </div>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Box
            className="flex items-center justify-between mb-4"
            sx={{ borderBottom: "1px solid #ccc", pb: 2 }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              className="flex items-center gap-2"
            >
              <PaymentIcon color="primary" />
              Payment
            </Typography>
          </Box>

          {cartData.length === 0 ? (
            <Typography>Your cart is empty.</Typography>
          ) : (
            <div className="flex flex-col gap-4">
              {cartData.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b border-neutral-500 pb-2"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-14 object-cover rounded"
                  />
                  <div className="flex-1 px-3">
                    <Typography className="font-semibold text-sm truncate">
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ${item.price}
                    </Typography>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => decrease(item.id)}
                    >
                      -
                    </Button>
                    <Typography>{item.quantity}</Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => addToCart(item)}
                    >
                      +
                    </Button>
                  </div>

                  <IconButton
                    onClick={() => removeFromCart(item.id)}
                    color="error"
                  >
                    ✕
                  </IconButton>
                </div>
              ))}

              <div className="flex justify-between items-center mt-4">
                <Typography variant="subtitle1" fontWeight="bold">
                  Total:
                </Typography>
                <Typography variant="subtitle1" fontWeight="bold">
                  ${totalPrice.toFixed(2)}
                </Typography>
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <Button color="error" onClick={clearCart}>
                  <DeleteIcon />
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<PaymentIcon />}
                >
                  Checkout
                </Button>
              </div>
            </div>
          )}
        </Box>
      </Modal>
    </>
  );
}
