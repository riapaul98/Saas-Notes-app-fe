import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import {
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Modal,
  ModalDialog,
} from "@mui/joy";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import { deleteNoteAPI, fetchNotesAPI } from "../api/notesAPI";
import SnackbarNotify from "./SnackbarNotify";
export default function OpenDeleteModal({
  modalFlag,
  note,
  setOpenModalFlag,
  setNotes,
  setOpenSnackbar,
  setSnackbarMessage,
  setSnackbarType,
}) {
  const { user } = useContext(AuthContext);
//   const [openSnackbar, setOpenSnackbar] = useState(false);
//   const [snackbarMessage, setSnackbarMessage] = useState("");
//   const [snackbarType, setSnackbarType] = useState("neutral");
  async function handleDeleteNote(note) {
    const { _id } = note;
    const data = {
      userId: user.userInfo.userId,
      noteId: _id,
    };
    try {
      const response = await deleteNoteAPI(user, data, _id);
      setOpenModalFlag(false);
      if (response.status === 200) setSnackbarType("success");
      else setSnackbarType("danger");
      setOpenSnackbar(true);
      setSnackbarMessage(response.data.message);
      const fetchedNotes = await fetchNotesAPI(user);
      setNotes(fetchedNotes);
    } catch (err) {
      setOpenSnackbar(true);
      setSnackbarMessage(err.message);
      setSnackbarType("danger");
      console.log("Error adding note:", err.message);
    }
  }
  return (
    modalFlag && (
      <div>
        <Modal open={modalFlag}>
          <ModalDialog variant="outlined" role="alertdialog">
            <DialogTitle>
              <WarningRoundedIcon />
              Confirmation
            </DialogTitle>
            <Divider />
            <DialogContent>
              Are you sure you want to delete the note?
            </DialogContent>
            <DialogActions>
              <Button
                variant="solid"
                color="danger"
                onClick={() => {
                  handleDeleteNote(note);
                }}
              >
                Confirm
              </Button>
              <Button
                variant="plain"
                color="neutral"
                onClick={() => setOpenModalFlag(false)}
              >
                Cancel
              </Button>
            </DialogActions>
          </ModalDialog>
        </Modal>
      </div>
    )
  );
}
