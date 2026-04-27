package com.example.demo.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "registrations")
public class Registration {
    @Id
    private String id;
    private String eventId;
    private String studentName;
    private String studentId;
    private LocalDateTime registrationDate;
}
