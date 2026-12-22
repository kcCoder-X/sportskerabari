package com.sportskerabari.repository;

import com.sportskerabari.entity.User;
import com.sportskerabari.entity.enums.AccountStatus;
import com.sportskerabari.entity.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID>, JpaSpecificationExecutor<User> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    Optional<User> findByProviderIdAndAuthProvider(String providerId, com.sportskerabari.entity.enums.AuthProvider authProvider);

    List<User> findByRoleAndAccountStatus(Role role, AccountStatus accountStatus);

    List<User> findByRole(Role role);
}
