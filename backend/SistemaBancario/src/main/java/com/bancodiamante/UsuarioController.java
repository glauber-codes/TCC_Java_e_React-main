package com.bancodiamante;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*") 
public class UsuarioController {

    @Autowired
    private UsuarioRepository repository;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    // Returns a copy of the Usuario with the password hash stripped out, safe to send as JSON.
    // Never mutate the managed entity directly - see BancoController for why.
    private Usuario semSenha(Usuario usuario) {
        Usuario copia = new Usuario();
        copia.setId(usuario.getId());
        copia.setNomeCompleto(usuario.getNomeCompleto());
        copia.setEmail(usuario.getEmail());
        copia.setCpf(usuario.getCpf());
        copia.setNumeroConta(usuario.getNumeroConta());
        copia.setTipoConta(usuario.getTipoConta());
        copia.setSaldo(usuario.getSaldo());
        copia.setObservacoes(usuario.getObservacoes());
        copia.setSenha(null);
        return copia;
    }

    // READ ALL ACCOUNTS (never exposes password hashes)
    @GetMapping
    public List<Usuario> listarTodos() {
        return repository.findAll().stream()
                .map(this::semSenha)
                .collect(Collectors.toList());
    }

    // CREATE NEW ACCOUNT HOLDER
    @PostMapping
    public Usuario salvar(@Valid @RequestBody Usuario usuario){
        if (usuario.getSaldo() != null && usuario.getSaldo().compareTo(java.math.BigDecimal.ZERO) < 0) {
            throw new RuntimeException("O saldo inicial não pode ser negativo.");
        }

        boolean cpfJaExiste = repository.findAll().stream()
                .anyMatch(u -> u.getCpf() != null && u.getCpf().equals(usuario.getCpf()));
        if (cpfJaExiste) {
            throw new RuntimeException("Já existe uma conta cadastrada com este CPF.");
        }

        boolean emailJaExiste = repository.findAll().stream()
                .anyMatch(u -> u.getEmail() != null && u.getEmail().equalsIgnoreCase(usuario.getEmail()));
        if (emailJaExiste) {
            throw new RuntimeException("Já existe uma conta cadastrada com este e-mail.");
        }

        // Hash the incoming plain-text password before saving
        usuario.setSenha(encoder.encode(usuario.getSenha()));
        try {
            Usuario salvo = repository.save(usuario);
            return semSenha(salvo);
        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            // Safety net: catches the case where two requests race past the checks above
            throw new RuntimeException("CPF ou e-mail já cadastrado no banco de dados.");
        }
    }

    // LOGIN: checks email + password against the stored hash
    @PostMapping("/login")
    public Usuario login(@RequestBody Map<String, String> credenciais) {
        String email = credenciais.get("email");
        String senha = credenciais.get("senha");

        Usuario usuario = repository.findAll().stream()
                .filter(u -> u.getEmail() != null && u.getEmail().equalsIgnoreCase(email))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Usuario nao encontrado"));

        if (senha == null || !encoder.matches(senha, usuario.getSenha())) {
            throw new RuntimeException("Senha incorreta");
        }

        return semSenha(usuario);
    }

    // UPDATE PROFILE SETTINGS
    // Only nomeCompleto, email and senha can be changed here - matches how real bank apps
    // work: CPF, account number and account type are locked and can't be self-edited.
    // body: { "nomeCompleto": "...", "email": "...", "senhaAtual": "...", "novaSenha": "..." (opcional) }
    @PutMapping("/{id}/perfil")
    public Usuario atualizarPerfil(@PathVariable int id, @RequestBody Map<String, String> body) {
        String nomeCompleto = body.get("nomeCompleto");
        String email = body.get("email");
        String senhaAtual = body.get("senhaAtual");
        String novaSenha = body.get("novaSenha");

        Usuario usuario = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario nao encontrado com o id: " + id));

        // Always require the current password to change anything in the profile,
        // exactly like real bank apps do before allowing any account changes.
        if (senhaAtual == null || senhaAtual.isBlank() || !encoder.matches(senhaAtual, usuario.getSenha())) {
            throw new RuntimeException("Senha atual incorreta.");
        }

        if (nomeCompleto == null || nomeCompleto.isBlank()) {
            throw new RuntimeException("O nome completo é obrigatório.");
        }
        usuario.setNomeCompleto(nomeCompleto);

        if (email == null || email.isBlank()) {
            throw new RuntimeException("O e-mail é obrigatório.");
        }
        if (!email.equalsIgnoreCase(usuario.getEmail())) {
            boolean emailJaExiste = repository.findAll().stream()
                    .anyMatch(u -> u.getId() != id && u.getEmail() != null && u.getEmail().equalsIgnoreCase(email));
            if (emailJaExiste) {
                throw new RuntimeException("Já existe uma conta cadastrada com este e-mail.");
            }
        }
        usuario.setEmail(email);

        // Password change is optional - only happens if novaSenha was actually sent
        if (novaSenha != null && !novaSenha.isBlank()) {
            if (novaSenha.length() < 6) {
                throw new RuntimeException("A nova senha deve ter no mínimo 6 caracteres.");
            }
            usuario.setSenha(encoder.encode(novaSenha));
        }

        try {
            return semSenha(repository.save(usuario));
        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            throw new RuntimeException("E-mail já cadastrado no banco de dados.");
        }
    }

    // DELETE ACCOUNT
    @DeleteMapping("/{id}")
    public void deletar(@PathVariable int id){
        repository.deleteById(id);
    }
}