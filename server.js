import express from "express";
import HttpError from "./middleware/HttpError.js";

const app = express();

app.use(express.json());

const taskList = [
  { id: 1, task: "express crud", desc: "express crud" },
  { id: 2, task: "learn new things", desc: "learn new things" },
];

app.get("/", (req, res, next) => {
  try {
    if (taskList.length === 0) {
      next("no task data found", 404);
    }

    res.status(200).json({
      success: true,
      message: "data fetched successfully",
      total: taskList.length,
      taskList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// get id though

app.get("/task/:id", (req, res, next) => {
  try {
    if (taskList.length == -1) {
      next("no data ", 404);
    }
    const { id } = req.params;

    const task = taskList.find((t) => t.id === Number(id));

    res.status(200).json({
      success: true,
      message: "id through data fetched successfully",
      total: taskList.length,
      taskList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// create

app.post("/add", (req, res, next) => {
  try {
    if (task === undefined || desc === undefined) {
      next("task and desc is required", 400);
    }

    const newTask = {
      id: id.Date().getTime(),
      task,
      desc,
    };
    taskList.push(newTask);

    res.status(201).json({
      success: true,
      message: "task added successfully ",
      total: taskList.length,
      newTask,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// patch

app.patch("/updatetask", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    const taskFound = taskList.find((t) => t.id === id);

    if (!taskFound) {
      next(new HttpError("task not found with this is", 404));
    }

    const { task, desc } = req.body;

    if (task && task.trim() !== "") {
      taskFound.task = task;
    }

    if (desc && desc.trim() !== "") {
      taskFound.desc = desc;
    }

    res.status(200).json({ message: "updated successfully...", taskFound });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

//  put

app.put("/update", (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const index = taskList.findIndex((t) => t.id === id);

    if (index === -1) {
      next(new HttpError("task not found with this index"));
    }

    const { task, desc } = req.body;

    taskList[index] = {
      id: taskList[index].id,
      task,
      desc,
    };

    const update = taskList[index];

    req.status(200).json({ message: "task updated successfully!!", update });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// delete 

app.delete("/delete/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const index = taskList.findIndex((t) => t.id === Number(id));

    if (index === -1) {
      res.status(404).json({ message: "no task data found" });
    }

    taskList.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "task data deleted successfully",
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

const port = 2000;
app.use((rea, res, next) => {
  if (!taskList) {
    next("no requested route found", 404);
  }
});

app.use((error, req, res, next) => {
  if (res.headrersSent) {
    next(error.message);
  }

  res
    .status(statusCode || 500)
    .json({ error: error.message("internal server error"), statusCode });
});

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server is running on port ${port}`);
});
