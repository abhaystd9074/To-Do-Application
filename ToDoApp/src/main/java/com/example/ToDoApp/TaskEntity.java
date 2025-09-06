package com.example.ToDoApp;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TaskEntity {
    @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String title;
    private int deadline; // deadlines will be in hours
    private String status; // status can "pending" or "completed"

}
