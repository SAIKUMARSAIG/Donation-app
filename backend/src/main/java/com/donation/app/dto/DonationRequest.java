package com.donation.app.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DonationRequest {
    private String donationType;
    private String description;
    private String quantity;
    private String pickupAddress;
    private String contactNumber;
    private String image;
}
