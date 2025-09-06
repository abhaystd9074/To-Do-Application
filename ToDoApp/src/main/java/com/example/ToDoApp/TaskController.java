package com.example.ToDoApp;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.config.Task;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class TaskController {

     @Autowired
    TaskService taskService;

     // adding task
    @PostMapping("/addTask")
    public ResponseEntity<TaskEntity> addNewTask(@RequestBody TaskEntity task){

        return ResponseEntity.ok(taskService.addTask(task));
    }

     // get all tasks
    @GetMapping("/getAll")
    public ResponseEntity<List<TaskEntity>> getAllTasks(){
        return ResponseEntity.ok(taskService.getAllTask());
    }

    //getting tasks by id
    @GetMapping("/getTask/{id}")
    public ResponseEntity<?> getTaskById(@PathVariable int id){
        TaskEntity task=taskService.getTaskById(id);
        if(task == null){
            return ResponseEntity.notFound().build();
        }
        else return ResponseEntity.ok(task);
    }
    // delete tasks by id
    @DeleteMapping("deleteTask/{id}")
    public ResponseEntity<?> deleteTaskById(@PathVariable int id){
        TaskEntity task=taskService.getTaskById(id);
        if(task == null){
            return ResponseEntity.notFound().build();
        }
        else{
            taskService.deleteById(id);
            return ResponseEntity.ok("Task deleted Successfully");
        }
    }

    // get all tasks by status
    @GetMapping("/getAllByStatus/{status}")
    public ResponseEntity<List<TaskEntity>> getAllTasks(@PathVariable String status){
        return ResponseEntity.ok(taskService.getTasksByStatus(status));
    }

    //mark task as done
    @PutMapping("markTask/{id}")
    public ResponseEntity<?>markTaskAsDone(@PathVariable int id){
        TaskEntity task=taskService.getTaskById(id);
        if(task == null){
            return ResponseEntity.notFound().build();
        }
        else{
            taskService.updateTask(id);
            return ResponseEntity.ok("Task Mark as completed");
        }
    }
}
