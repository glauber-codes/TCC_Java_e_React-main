package com.bancodiamante;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/banco")
@CrossOrigin(origins = "*")
public class BancoController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private TransacaoRepository transacaoRepository;

    // ----------------------------------------------------------------------
    // DEPOSITO
    // body: { "usuarioId": 1, "valor": 100.00 }
    // ----------------------------------------------------------------------
    @PostMapping("/deposito")
    @Transactional
    public Usuario depositar(@RequestBody Map<String, Object> body) {
        int usuarioId = (int) body.get("usuarioId");
        BigDecimal valor = lerValorMonetario(body.get("valor"));

        validarValorPositivo(valor);

        Usuario usuario = buscarUsuarioOuFalhar(usuarioId);
        usuario.setSaldo(usuario.getSaldo().add(valor));
        usuarioRepository.save(usuario);

        registrarTransacao("DEPOSITO", valor, usuario.getId(), null, null,
                "Depósito em conta");

        return semSenha(usuario);
    }

    // ----------------------------------------------------------------------
    // SAQUE
    // body: { "usuarioId": 1, "valor": 50.00 }
    // ----------------------------------------------------------------------
    @PostMapping("/saque")
    @Transactional
    public Usuario sacar(@RequestBody Map<String, Object> body) {
        int usuarioId = (int) body.get("usuarioId");
        BigDecimal valor = lerValorMonetario(body.get("valor"));

        validarValorPositivo(valor);

        Usuario usuario = buscarUsuarioOuFalhar(usuarioId);

        if (usuario.getSaldo().compareTo(valor) < 0) {
            throw new RuntimeException("Saldo insuficiente para realizar o saque.");
        }

        usuario.setSaldo(usuario.getSaldo().subtract(valor));
        usuarioRepository.save(usuario);

        registrarTransacao("SAQUE", valor, usuario.getId(), null, null,
                "Saque em conta");

        return semSenha(usuario);
    }

    // ----------------------------------------------------------------------
    // TRANSFERENCIA
    // body: { "usuarioId": 1, "valor": 75.00, "destinoNumeroConta": "100002" }
    // ou:   { "usuarioId": 1, "valor": 75.00, "destinoEmail": "bruno@email.com" }
    // ou:   { "usuarioId": 1, "valor": 75.00, "destinoCpf": "222.222.222-22" }
    // ----------------------------------------------------------------------
    @PostMapping("/transferencia")
    @Transactional
    public Usuario transferir(@RequestBody Map<String, Object> body) {
        int usuarioId = (int) body.get("usuarioId");
        BigDecimal valor = lerValorMonetario(body.get("valor"));
        String destinoNumeroConta = (String) body.get("destinoNumeroConta");
        String destinoEmail = (String) body.get("destinoEmail");
        String destinoCpf = (String) body.get("destinoCpf");

        validarValorPositivo(valor);

        Usuario origem = buscarUsuarioOuFalhar(usuarioId);
        Usuario destino = buscarDestinoOuFalhar(destinoNumeroConta, destinoEmail, destinoCpf);

        if (destino.getId() == origem.getId()) {
            throw new RuntimeException("Não é possível transferir para a própria conta.");
        }

        if (origem.getSaldo().compareTo(valor) < 0) {
            throw new RuntimeException("Saldo insuficiente para realizar a transferência.");
        }

        origem.setSaldo(origem.getSaldo().subtract(valor));
        destino.setSaldo(destino.getSaldo().add(valor));
        usuarioRepository.save(origem);
        usuarioRepository.save(destino);

        registrarTransacao("TRANSFERENCIA_ENVIADA", valor, origem.getId(), destino.getId(), destino.getNomeCompleto(),
                "Transferência enviada para " + destino.getNomeCompleto());
        registrarTransacao("TRANSFERENCIA_RECEBIDA", valor, destino.getId(), origem.getId(), origem.getNomeCompleto(),
                "Transferência recebida de " + origem.getNomeCompleto());

        return semSenha(origem);
    }

    // ----------------------------------------------------------------------
    // EXTRATO (histórico de transações de uma conta)
    // ----------------------------------------------------------------------
    @GetMapping("/extrato/{usuarioId}")
    public List<Transacao> extrato(@PathVariable int usuarioId) {
        return transacaoRepository.findByUsuarioIdOrderByDataHoraDesc(usuarioId);
    }

    // ----------------------------------------------------------------------
    // BUSCAR CONTA POR CHAVE (número da conta, e-mail ou CPF)
    // Usado para confirmar o nome do destinatário ANTES de transferir, evitando
    // que o usuário transfira para a conta errada por erro de digitação.
    // Retorna apenas dados públicos da conta (nunca a senha ou o saldo).
    // body: { "numeroConta": "100002" } ou { "email": "..." } ou { "cpf": "..." }
    // ----------------------------------------------------------------------
    @PostMapping("/buscar-destinatario")
    public Map<String, String> buscarDestinatario(@RequestBody Map<String, String> body) {
        Usuario destino = buscarDestinoOuFalhar(body.get("numeroConta"), body.get("email"), body.get("cpf"));

        Map<String, String> resposta = new java.util.LinkedHashMap<>();
        resposta.put("nomeCompleto", destino.getNomeCompleto());
        resposta.put("numeroConta", destino.getNumeroConta());
        return resposta;
    }

    // ----------------------------------------------------------------------
    // Helpers internos
    // ----------------------------------------------------------------------

    private void validarValorPositivo(BigDecimal valor) {
        if (valor == null || valor.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("O valor da operação deve ser maior que zero.");
        }
    }

    // Lê um valor monetário do JSON e arredonda imediatamente para 2 casas decimais.
    // Necessário porque o JavaScript no navegador manda números de ponto flutuante
    // (ex: 776 pode virar "775.9999999999999" devido a imprecisão do IEEE-754), e sem
    // este arredondamento esses centavos perdidos eram salvos direto no saldo da conta.
    private BigDecimal lerValorMonetario(Object valorBruto) {
        if (valorBruto == null) {
            throw new RuntimeException("O valor da operação é obrigatório.");
        }
        BigDecimal valor = new BigDecimal(valorBruto.toString());
        return valor.setScale(2, RoundingMode.HALF_UP);
    }

    private Usuario buscarUsuarioOuFalhar(int usuarioId) {
        return usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario nao encontrado com o id: " + usuarioId));
    }

    private Usuario buscarDestinoOuFalhar(String numeroConta, String email, String cpf) {
        if (numeroConta != null && !numeroConta.isBlank()) {
            return usuarioRepository.findAll().stream()
                    .filter(u -> numeroConta.equals(u.getNumeroConta()))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("Conta de destino não encontrada (número da conta)."));
        }
        if (email != null && !email.isBlank()) {
            return usuarioRepository.findAll().stream()
                    .filter(u -> u.getEmail() != null && u.getEmail().equalsIgnoreCase(email))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("Conta de destino não encontrada (e-mail)."));
        }
        if (cpf != null && !cpf.isBlank()) {
            return usuarioRepository.findAll().stream()
                    .filter(u -> cpf.equals(u.getCpf()))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("Conta de destino não encontrada (CPF)."));
        }
        throw new RuntimeException("Informe o número da conta, e-mail ou CPF de destino.");
    }

    private void registrarTransacao(String tipo, BigDecimal valor, int usuarioId, Integer contraparteId,
                                      String contraparteNome, String descricao) {
        Transacao t = new Transacao(tipo, valor, usuarioId, descricao);
        t.setContraparteId(contraparteId);
        t.setContraparteNome(contraparteNome);
        transacaoRepository.save(t);
    }

    // Returns a copy of the Usuario with the password hash stripped out, safe to send as JSON.
    // IMPORTANT: never mutate the managed entity itself here - doing so marks it dirty with
    // senha=null right before the transaction commits, and @NotBlank on senha then fails
    // Bean Validation at flush time, causing "Could not commit JPA transaction".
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
}
