package com.bancodiamante;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "transacoes")
public class Transacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    // "DEPOSITO", "SAQUE", "TRANSFERENCIA_ENVIADA", "TRANSFERENCIA_RECEBIDA"
    private String tipo;

    private BigDecimal valor;

    private LocalDateTime dataHora;

    // Conta que sofreu o efeito desta linha (dono do extrato)
    private int usuarioId;

    // Apenas para transferências: a outra ponta da operação
    private Integer contraparteId;
    private String contraparteNome;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    public Transacao() {
        this.dataHora = LocalDateTime.now();
    }

    public Transacao(String tipo, BigDecimal valor, int usuarioId, String descricao) {
        this.tipo = tipo;
        this.valor = valor;
        this.usuarioId = usuarioId;
        this.descricao = descricao;
        this.dataHora = LocalDateTime.now();
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public BigDecimal getValor() {
        return valor;
    }

    public void setValor(BigDecimal valor) {
        this.valor = valor;
    }

    public LocalDateTime getDataHora() {
        return dataHora;
    }

    public void setDataHora(LocalDateTime dataHora) {
        this.dataHora = dataHora;
    }

    public int getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(int usuarioId) {
        this.usuarioId = usuarioId;
    }

    public Integer getContraparteId() {
        return contraparteId;
    }

    public void setContraparteId(Integer contraparteId) {
        this.contraparteId = contraparteId;
    }

    public String getContraparteNome() {
        return contraparteNome;
    }

    public void setContraparteNome(String contraparteNome) {
        this.contraparteNome = contraparteNome;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }
}
