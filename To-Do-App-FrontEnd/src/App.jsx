import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Select,
  Container,
  Box,
  Paper,
  FormControl,
  MenuItem,
  InputLabel,
  TextField,
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
function App() {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState("");
  const handleChange = (e) => setStatus(e.target.value);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [filter, setFilter] = useState("All");

  // this is a reusable function and automatically update if any thing is changed

  const fetchTasks = async () => {
    try {
      const url =
        filter === "All"
          ? "http://localhost:8080/getAll"
          : `http://localhost:8080/getAllByStatus/${filter}`;

      const res = await axios.get(url);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  // this function is used for adding new tasks
  const handleAddTask = async () => {
    if (!title || !deadline || !status) {
      setShowForm(false);
      return;
    }

    try {
      await axios.post("http://localhost:8080/addTask", {
        title,
        deadline,
        status,
      });
      fetchTasks();
    } catch (err) {
      console.error("Error adding task:", err);
    }

    setTitle("");
    setDeadline("");
    setStatus("");
    setShowForm(false);
  };

  //  this is for deleting the task

  const deleteHandleTask = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/deleteTask/${id}`);
      const res = await fetchTasks(); //axios.get("http://localhost:8080/getAll");
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };
  const handleStatusChange = async (id) => {
    await axios.put(`http://localhost:8080/markTask/${id}`);
    fetchTasks();
  };

  // this runs every time when filter will changed
  useEffect(() => {
    fetchTasks();
  }, [filter]);

  return (
    <>
     <AppBar position="fixed" sx={{ background: "linear-gradient(90deg, #d219c6ff, #61b2efff)" }}>
  <Toolbar>
    <Typography 
      variant="h4" 
      sx={{ flexGrow: 1, textAlign: "center", fontWeight: "bold" }}
    >
      To-Do Application
    </Typography>
  </Toolbar>
</AppBar>


      <Container maxWidth="md" sx={{ border: 2, 
    borderRadius: 3, 
    mt: 12, 
    p: 3, 
    bgcolor: "#c4bdbdff", 
    boxShadow: 3  }}>
        <Box
          sx={{
            mt: 2,
            mb: 2,
            display: "flex",
            gap: 1,
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant={filter === "All" ? "contained" : "outlined"}
            onClick={() => setFilter("All")}
          >
            All
          </Button>
          <Button
            variant={filter === "Pending" ? "contained" : "outlined"}
            onClick={() => setFilter("Pending")}
          >
            Pending
          </Button>
          <Button
            variant={filter === "Completed" ? "contained" : "outlined"}
            onClick={() => setFilter("Completed")}
          >
            Completed
          </Button>
        </Box>

        {tasks.map((task) => (
          <Box key={task.id} sx={{ mb: 2 }}>
            <Paper
             sx={{ 
    p: 2, 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "space-between", 
    borderRadius: 2, 
    boxShadow: 2, 
    "&:hover": { boxShadow: 5, bgcolor: "#a6ebf2ff" }
  }}
            >
              <Box>
                <Typography variant="h6">{task.title}</Typography>
                <Typography variant="body2">
                  Deadline: {task.deadline}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Status: {task.status}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/*  delete button */}
                <Button
                  variant="outlined"
                  onClick={() => deleteHandleTask(task.id)}
                  startIcon={<DeleteIcon />}
                >
                  Delete
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => handleStatusChange(task.id)}
                >
                  Change Status
                </Button>
              </Box>
            </Paper>
          </Box>
        ))}

        <Button
          sx={{ ml: 40, mb: 2 }}
          onClick={() => setShowForm(true)}
          variant="contained"
        >
          Add new Task
        </Button>

        {showForm && (
          <Container sx={{ border: 2, mb: 2 }}>
            <FormControl sx={{ m: 1 }} variant="standard">
              <TextField
                id="outlined-basic"
                label="Title"
                variant="outlined"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </FormControl>

            <FormControl sx={{ m: 1 }} variant="standard">
              <TextField
                id="outlined-basic"
                label="Deadline"
                variant="outlined"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </FormControl>

            <FormControl sx={{ m: 1, minWidth: 120 }}>
              <InputLabel>Status</InputLabel>
              <Select value={status} onChange={handleChange} label="Status">
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
              </Select>
            </FormControl>

            <Button
              sx={{ ml: 40, mb: 2 }}
              onClick={handleAddTask}
              variant="contained"
            >
              Add
            </Button>
          </Container>
        )}
      </Container>
    </>
  );
}
export default App;
