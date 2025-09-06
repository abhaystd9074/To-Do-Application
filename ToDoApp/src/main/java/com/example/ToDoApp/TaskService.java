package com.example.ToDoApp;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

      @Autowired
      TaskRepository repo;

     // task add
    public TaskEntity addTask(TaskEntity task){
       return repo.save(task);
    }
    // delete task by id
    public void deleteById(int id){
        repo.deleteById(id);
    }
    //get all task
    public List<TaskEntity> getAllTask(){
        return repo.findAll();
    }

    //update task
    public TaskEntity updateTask(int id){
       TaskEntity updated=repo.findById(id).orElse(null);

       if(updated != null ){
           if(updated.getStatus().equals("Completed")){
               updated.setStatus("Pending");
           }
           else
           updated.setStatus("Completed");
           return repo.save(updated);
       }
       return null;
    }

    // Get Task by id
    public TaskEntity getTaskById(int id) {
        return repo.findById(id).orElse(null);
    }

    //get tasks by status
    public List<TaskEntity> getTasksByStatus(String status){
        return repo.findByStatus(status);
    }



}
