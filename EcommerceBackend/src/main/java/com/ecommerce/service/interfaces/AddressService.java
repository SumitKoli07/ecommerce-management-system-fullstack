package com.ecommerce.service.interfaces;

import java.util.List;

import com.ecommerce.model.dto.AddressRequest;
import com.ecommerce.model.dto.AddressResponse;

public interface AddressService {

    AddressResponse createAddress(AddressRequest request);

    AddressResponse updateAddress(Long addressId, AddressRequest request);

    AddressResponse getAddressById(Long addressId);

    List<AddressResponse> getAddressesByUser(Long userId);

    void deleteAddress(Long addressId);
}
