package com.example.demo.service;

import com.example.demo.model.Event;
import com.example.demo.model.Registration;
import com.example.demo.repository.RegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RegistrationService {

    @Autowired
    private RegistrationRepository registrationRepository;

    @Autowired
    private EventService eventService;

    public List<Registration> getAllRegistrations() {
        return registrationRepository.findAll();
    }

    public List<Registration> getRegistrationsForEvent(String eventId) {
        return registrationRepository.findByEventId(eventId);
    }

    public List<Registration> getRegistrationsForStudent(String studentId) {
        return registrationRepository.findByStudentId(studentId);
    }

    public Registration createRegistration(Registration registration) {
        // Validate event exists
        Event event = eventService.getEventById(registration.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found"));
        
        // Optional capacity check logic could go here
        
        registration.setRegistrationDate(LocalDateTime.now());
        return registrationRepository.save(registration);
    }
}
