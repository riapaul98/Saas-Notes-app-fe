import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthProvider.jsx";
import Button from "@mui/joy/Button";
import { useNavigate } from "react-router-dom";
import Typography from "@mui/joy/Typography";
import Add from "@mui/icons-material/Add";
import ViewAllNotes from "../components/ViewAllNotes";
import OpenAddEditModal from "../components/OpenAddEditModal";
import { addNoteAPI, fetchNotesAPI } from "../api/notesAPI";
import SnackbarNotify from "../components/SnackbarNotify";
export default function Dashboard() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);
  const [openModalFlag, setOpenModalFlag] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [modalType, setModalType] = useState("");
  const [notes, setNotes] = useState([]);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarType, setSnackbarType] = useState("neutral");
  function handleLogout() {
    localStorage.removeItem("userDetails");
    setUser(null);
    navigate("/");
  }
  async function handleAddNotes() {
    //modal opens for add notes
    const data = { title: title, content: content };
    if (!title.trim() || !content.trim()) {
      console.log("All fields are required!");
      return;
    }
    try {
      const response = await addNoteAPI(user, data);
      setOpenModalFlag(false);
      setTitle("");
      setContent("");
      if (response.status === 201) setSnackbarType("success");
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
  function openModal() {
    return (
      modalType === "add" && (
        <OpenAddEditModal
          modalFlag={openModalFlag}
          setOpenModalFlag={setOpenModalFlag}
          title={title}
          setTitle={setTitle}
          content={content}
          setContent={setContent}
          handleNoteAction={handleAddNotes}
        />
      )
    );
  }
  useEffect(() => {
    (async () => {
      try {
        const resp = await fetchNotesAPI(user);
        setNotes(resp);
      } catch (err) {
        console.log("Error fetching notes:", err.message);
        setNotes([]);
      }
    })();
  }, []);
  return (
    <>
      <Typography sx={{ display: "flex", justifyContent: "center" }} level="h4">
        <b>Welcome {user.userInfo.name}</b>
      </Typography>
      <div className="flex justify-center gap-4 mt-5">
        <Button
          startDecorator={<Add />}
          variant="soft"
          color="success"
          onClick={() => {
            setOpenModalFlag(true);
            setModalType("add");
          }}
        >
          Add new notes
        </Button>
        <Button color="danger" variant="soft" onClick={handleLogout}>
          Logout
        </Button>
      </div>
      {/* Display all notes */}
      <div className="flex justify-center mt-10">
        <Typography level="h3">MY NOTES</Typography>
      </div>
      <ViewAllNotes setNotes={setNotes} notes={notes} />
      {/* modal component for add new notes */}
      {openModal()}
      <SnackbarNotify
        type={snackbarType}
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        message={snackbarMessage}
      />
    </>
  );
}
