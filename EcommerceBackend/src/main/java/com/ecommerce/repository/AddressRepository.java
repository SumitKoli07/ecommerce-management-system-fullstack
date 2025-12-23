package com.ecommerce.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecommerce.model.entity.Address;

public interface AddressRepository extends JpaRepository<Address, Long> {

    List<Address> findByUser_UserId(Long userId);

    boolean existsByUser_UserIdAndDefaultAddressTrue(Long userId);
}
