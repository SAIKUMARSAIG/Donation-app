package com.donation.app.controller;

import com.donation.app.dto.DonationRequest;
import com.donation.app.entity.Donation;
import com.donation.app.service.DonationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/donations")
@RequiredArgsConstructor
public class DonationController {

    private final DonationService donationService;

    @PostMapping
    public ResponseEntity<Donation> createDonation(
            @RequestBody DonationRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(donationService.createDonation(request, authentication.getName()));
    }

    @GetMapping
    public ResponseEntity<List<Donation>> getAllDonations() {
        return ResponseEntity.ok(donationService.getAllDonations());
    }
    
    @GetMapping("/my-donations")
    public ResponseEntity<List<Donation>> getMyDonations(Authentication authentication) {
        return ResponseEntity.ok(donationService.getMyDonations(authentication.getName()));
    }
}
