import Snackbar from "@mui/joy/Snackbar";
export default function SnackbarNotify({
  type,
  open,
  setOpen,
  message,
}) {
  return (
    <Snackbar
      autoHideDuration={2000}
      open={open}
      variant={"soft"}
      color={type}
      onClose={(event, reason) => {
        if (reason === "clickaway") {
          return;
        }
        setOpen(false);
      }}
    >
      {message}
    </Snackbar>
  );
}
