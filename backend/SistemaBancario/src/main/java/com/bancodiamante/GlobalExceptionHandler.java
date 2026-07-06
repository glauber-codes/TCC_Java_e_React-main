package com.bancodiamante;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

// Centraliza o tratamento de erros para que o React sempre receba um JSON
// no formato { "message": "..." }, seja erro de validação (@Valid) ou de regra de negócio.
@RestControllerAdvice
public class GlobalExceptionHandler {

    // Erros de validação do Bean Validation (@NotBlank, @Email, @Pattern, etc.)
    // Retorna a mensagem do PRIMEIRO campo inválido encontrado.
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationException(MethodArgumentNotValidException ex) {
        String mensagem = ex.getBindingResult().getFieldErrors().stream()
                .findFirst()
                .map(erro -> erro.getDefaultMessage())
                .orElse("Dados inválidos. Verifique os campos preenchidos.");

        Map<String, String> corpo = new HashMap<>();
        corpo.put("message", mensagem);
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(corpo);
    }

    // Erros de regra de negócio lançados manualmente (ex: "Já existe uma conta com este CPF.")
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleRuntimeException(RuntimeException ex) {
        Map<String, String> corpo = new HashMap<>();
        corpo.put("message", ex.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(corpo);
    }
}
