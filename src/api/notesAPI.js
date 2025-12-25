import axiosInstance from "./axiosInstance";

async function addNoteAPI(user, data) {
  //modal opens for add notes

  const response = await axiosInstance.post("/api/auth/create_note", data, {
    headers: {
      Authorization: `Bearer ${user.jwtToken}`,
    },
  });
  return response;
}

const fetchNotesAPI = async (user) => {
  try {
    const response = await axiosInstance.get("/api/auth/notes", {
      headers: {
        Authorization: `Bearer ${user.jwtToken}`,
      },
    });
    return response.data.notes;
  } catch (err) {
    console.log("Error fetching notes:", err.message);
  }
};

async function editNoteAPI(user, data, _id) {
  const response = await axiosInstance.put(`/api/auth/note/${_id}`, data, {
    headers: {
      Authorization: `Bearer ${user.jwtToken}`,
    },
  });
  return response;
}

async function deleteNoteAPI(user, data, _id) {
  const response = await axiosInstance.delete(`/api/auth/note/${_id}`, {
    data,
    headers: {
      Authorization: `Bearer ${user.jwtToken}`,
    },
  });
  return response;
}

export { addNoteAPI, fetchNotesAPI, editNoteAPI, deleteNoteAPI };
