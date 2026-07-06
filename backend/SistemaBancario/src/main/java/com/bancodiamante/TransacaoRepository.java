package com.bancodiamante;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TransacaoRepository extends JpaRepository<Transacao, Integer> {
    // Busca todas as transações de uma conta, da mais recente para a mais antiga
    List<Transacao> findByUsuarioIdOrderByDataHoraDesc(int usuarioId);
}
