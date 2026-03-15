package com.donation.app.service;

import com.donation.app.dto.DonationRequest;
import com.donation.app.entity.Donation;
import com.donation.app.entity.User;
import com.donation.app.repository.DonationRepository;
import com.donation.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DonationService {

    private final DonationRepository donationRepository;
    private final UserRepository userRepository;

    public Donation createDonation(DonationRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        Donation donation = Donation.builder()
                .donationType(request.getDonationType())
                .description(request.getDescription())
                .quantity(request.getQuantity())
                .pickupAddress(request.getPickupAddress())
                .contactNumber(request.getContactNumber())
                .image(request.getImage())
                .user(user)
                .build();

        return donationRepository.save(donation);
    }

    public List<Donation> getAllDonations() {
        return donationRepository.findAll();
    }
    
    public List<Donation> getMyDonations(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return donationRepository.findByUserId(user.getId());
    }
}
