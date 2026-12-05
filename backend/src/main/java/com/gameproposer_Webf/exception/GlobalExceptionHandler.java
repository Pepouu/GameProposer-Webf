package com.gameproposer_Webf.exception;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.net.URI;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ProblemDetail> handleValidation(
          MethodArgumentNotValidException ex,
          HttpServletRequest request
  ) {
    Map<String, String> errors = new LinkedHashMap<>();
    for (FieldError fieldError : ex.getBindingResult().getFieldErrors()) {
      errors.putIfAbsent(fieldError.getField(), fieldError.getDefaultMessage());
    }
    ProblemDetail pd = buildProblem(
            HttpStatus.BAD_REQUEST,
            "Validation Failed",
            "A kérés egy vagy több mezője érvénytelen.",
            request
    );
    pd.setProperty("errors", errors);
    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(pd);
  }

  @ExceptionHandler(DuplicateEmailException.class)
  public ResponseEntity<ProblemDetail> handleDuplicateEmail(
          DuplicateEmailException ex,
          HttpServletRequest request
  ) {
    ProblemDetail pd = buildProblem(HttpStatus.CONFLICT, "Conflict", ex.getMessage(), request);
    pd.setProperty("errors", Map.of("email", ex.getMessage()));
    return ResponseEntity.status(HttpStatus.CONFLICT).body(pd);
  }

  @ExceptionHandler(BadCredentialsException.class)
  public ResponseEntity<ProblemDetail> handleBadCredentials(
          BadCredentialsException ex,
          HttpServletRequest request
  ) {
    ProblemDetail pd = buildProblem(
            HttpStatus.UNAUTHORIZED,
            "Unauthorized",
            "Hibás e-mail cím vagy jelszó.",
            request
    );
    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(pd);
  }

  @ExceptionHandler(AccessDeniedException.class)
  public ResponseEntity<ProblemDetail> handleAccessDenied(
          AccessDeniedException ex,
          HttpServletRequest request
  ) {
    ProblemDetail pd = buildProblem(
            HttpStatus.FORBIDDEN,
            "Forbidden",
            "Nincs jogosultság a művelet végrehajtásához.",
            request
    );
    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(pd);
  }

  @ExceptionHandler(ResourceNotFoundException.class)
  public ResponseEntity<ProblemDetail> handleNotFound(
          ResourceNotFoundException ex,
          HttpServletRequest request
  ) {
    ProblemDetail pd = buildProblem(HttpStatus.NOT_FOUND, "Not Found", ex.getMessage(), request);
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(pd);
  }

  @ExceptionHandler({IllegalArgumentException.class, MethodArgumentTypeMismatchException.class})
  public ResponseEntity<ProblemDetail> handleBadRequest(
          Exception ex,
          HttpServletRequest request
  ) {
    ProblemDetail pd = buildProblem(HttpStatus.BAD_REQUEST, "Bad Request", ex.getMessage(), request);
    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(pd);
  }

  @ExceptionHandler(Exception.class)
  public ResponseEntity<ProblemDetail> handleUnexpected(
          Exception ex,
          HttpServletRequest request
  ) {
    ProblemDetail pd = buildProblem(
            HttpStatus.INTERNAL_SERVER_ERROR,
            "Internal Server Error",
            "Váratlan szerverhiba történt.",
            request
    );
    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(pd);
  }

  private ProblemDetail buildProblem(
          HttpStatus status,
          String title,
          String detail,
          HttpServletRequest request
  ) {
    ProblemDetail pd = ProblemDetail.forStatusAndDetail(status, detail);
    pd.setTitle(title);
    pd.setInstance(URI.create(request.getRequestURI()));
    pd.setProperty("timestamp", Instant.now().toString());
    return pd;
  }
}