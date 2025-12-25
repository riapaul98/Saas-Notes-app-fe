import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalClose,
  ModalDialog,
  Stack,
  Typography,
} from "@mui/joy";
export default function OpenAddEditModal({
  modalFlag,
  note,
  setOpenModalFlag,
  title,
  setTitle,
  content,
  setContent,
  handleNoteAction,
}) {

  return (
    modalFlag && (
      <div>
        <Modal
          open={modalFlag}
          onClose={() => {
            setOpenModalFlag(false);
            setTitle("");
            setContent("");
          }}
        >
          <ModalDialog color="neutral" layout="center" size="sm" variant="soft">
            <ModalClose />
            <Typography>What's your note about?</Typography>
            <Stack spacing={2}>
              <FormControl>
                <FormLabel>Title</FormLabel>
                <Input
                  name="title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                  }}
                  autoFocus
                  required
                />
              </FormControl>
              <FormControl>
                <FormLabel>Content</FormLabel>
                <Input
                  name="content"
                  type="text"
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                  }}
                  required
                />
              </FormControl>
              <Button
                onClick={() => {
                  handleNoteAction(note, title, content);
                }}
              >
                Save
              </Button>
            </Stack>
          </ModalDialog>
        </Modal>
      </div>
    )
  );
}
