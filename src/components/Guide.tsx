// @ts-nocheck
import { useState } from "react";
import {
  DialogActions,
  Dialog,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const Guide = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setIsOpen(false);
  const theme = useTheme();

  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <div className="container">
      <h1 className="header-text">A short guide to help you use Fueler</h1>
      <p className="subhead-text">
        Let us show you how you can use Fueler productively for your different
        career need.
      </p>

      <img
        onClick={() => setIsOpen(true)}
        src="./assets/video_device.png"
        className="mx-auto my-0 cursor-pointer"
        width={551}
        alt=""
      />

      <Dialog
        fullWidth
        fullScreen={fullScreen}
        open={isOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div>
          <DialogActions>
            <svg
              onClick={handleClose}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={10}
              stroke="#333"
              className="w-6 h-6 cursor-pointer"
            >
              <path
                strokeLinecap="square"
                strokeLinejoin="square"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </DialogActions>
          <div style={{ minHeight: 320, display: "grid", placeItems: "center", padding: 32, background: "#f4f6fa", color: "#333", textAlign: "center" }}>
            <p>This portfolio UI demo showcases example workflows for organizing and presenting work.</p>
          </div>
</div>
      </Dialog>
    </div>
  );
};

export default Guide;
