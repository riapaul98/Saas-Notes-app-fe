import {
  Card,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  Typography,
} from "@mui/joy";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthProvider";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import OpenAddEditModal from "./OpenAddEditModal";
import OpenDeleteModal from "./OpenDeleteModal";
import { editNoteAPI, fetchNotesAPI } from "../api/notesAPI";
import SnackbarNotify from "./SnackbarNotify";

function ViewAllNotes({ setNotes, notes }) {
  const { user } = useContext(AuthContext);
  const [openModalFlag, setOpenModalFlag] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedContent, setEditedContent] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [modalType, setModalType] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarType, setSnackbarType] = useState("neutral");

  async function handleEditNote(note, title, content) {
    const { _id } = note;
    const data = {
      userId: user.userInfo.userId,
      noteId: _id,
      title: title,
      content: content,
    };
    try {
      const response = await editNoteAPI(user, data, _id);
      setOpenModalFlag(false);
      if (response.status === 200) setSnackbarType("success");
      else setSnackbarType("danger");
      setOpenSnackbar(true);
      setSnackbarMessage(response.data.message);
      const fetchedNotes = await fetchNotesAPI(user);
      setNotes(fetchedNotes);
      setEditedTitle("");
      setEditedContent("");
    } catch (err) {
      setOpenSnackbar(true);
      setSnackbarMessage(err.message);
      setSnackbarType("danger");
      console.log("Error adding note:", err.message);
    }
  }

  function openModal() {
    return modalType === "edit" ? (
      <OpenAddEditModal
        modalFlag={openModalFlag}
        note={selectedNote}
        setOpenModalFlag={setOpenModalFlag}
        title={editedTitle}
        setTitle={setEditedTitle}
        content={editedContent}
        setContent={setEditedContent}
        handleNoteAction={handleEditNote}
      />
    ) : modalType === "delete" ? (
      <OpenDeleteModal
        modalFlag={openModalFlag}
        note={selectedNote}
        setOpenModalFlag={setOpenModalFlag}
        setNotes={setNotes}
        setOpenSnackbar={setOpenSnackbar}
        setSnackbarMessage={setSnackbarMessage}
        setSnackbarType={setSnackbarType}
      />
    ) : null;
  }

  return (
    <div className="w-full px-3 flex justify-center mt-10">
      <Grid container spacing={1}>
        {notes?.map((note) => (
          <Grid key={note._id} xs={12} sm={6} md={4} alignItems={"stretch"}>
            <Card color="warning" variant="soft" sx={{ width: "100%", height: "100%" }}>
              <CardContent>
                <Typography
                  gutterBottom
                  sx={{ color: "text.secondary", fontSize: 14, fontWeight: "bold", wordBreak: "break-word" }}
                >
                  {note.title}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                    overflowWrap: "break-word"
                  }}
                >
                  {note.content}
                </Typography>
              </CardContent>
              <CardActions>
                <IconButton
                  variant="soft"
                  color="warning"
                  aria-label="edit notes"
                  onClick={() => {
                    setOpenModalFlag(true);
                    setSelectedNote(note);
                    setEditedContent(note.content);
                    setEditedTitle(note.title);
                    setModalType("edit");
                  }}
                >
                  <EditNoteRoundedIcon
                    sx={{ color: "gray" }}
                    fontSize="medium"
                  />
                </IconButton>
                <IconButton
                  color="danger"
                  aria-label="delete notes"
                  onClick={() => {
                    setOpenModalFlag(true);
                    setSelectedNote(note);
                    setEditedContent(note.content);
                    setEditedTitle(note.title);
                    setModalType("delete");
                  }}
                >
                  <DeleteForeverRoundedIcon fontSize="medium" />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      {openModal()}
      <SnackbarNotify
        type={snackbarType}
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        message={snackbarMessage}
      />
    </div>
  );
}
export default ViewAllNotes;
