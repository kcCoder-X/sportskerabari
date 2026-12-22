package com.sportskerabari.exception;

/** Thrown when a self-registered team member tries to log in before/without admin approval. */
public class AccountNotActiveException extends RuntimeException {
    public AccountNotActiveException(String message) {
        super(message);
    }
}
