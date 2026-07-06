package com.bancodiamante;

import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/emprestimo")
@CrossOrigin(origins = "*")
public class EmprestimoController {

    // ----------------------------------------------------------------------
    // SIMULACAO DE EMPRESTIMO/CREDITO
    // body: { "valor": 1000.00, "taxaJurosMensal": 2.5, "parcelas": 12 }
    // taxaJurosMensal é em porcentagem (ex: 2.5 significa 2.5% ao mês)
    //
    // Retorna a simulação pelos dois métodos mais comuns de juros, para fins
    // didáticos (comparar juros simples x compostos é um conteúdo clássico
    // de TCC sobre sistemas bancários):
    // ----------------------------------------------------------------------
    @PostMapping("/simular")
    public Map<String, Object> simular(@RequestBody Map<String, Object> body) {
        BigDecimal valor = new BigDecimal(body.get("valor").toString());
        BigDecimal taxaPercentual = new BigDecimal(body.get("taxaJurosMensal").toString());
        int parcelas = Integer.parseInt(body.get("parcelas").toString());

        if (valor.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("O valor do empréstimo deve ser maior que zero.");
        }
        if (taxaPercentual.compareTo(BigDecimal.ZERO) < 0) {
            throw new RuntimeException("A taxa de juros não pode ser negativa.");
        }
        if (parcelas <= 0 || parcelas > 360) {
            throw new RuntimeException("O número de parcelas deve ser entre 1 e 360.");
        }

        // Taxa em decimal, ex: 2.5% -> 0.025
        BigDecimal taxa = taxaPercentual.divide(new BigDecimal("100"), MathContext.DECIMAL64);

        Map<String, Object> resultado = new java.util.LinkedHashMap<>();
        resultado.put("valorSolicitado", arredondar(valor));
        resultado.put("taxaJurosMensal", taxaPercentual);
        resultado.put("parcelas", parcelas);
        resultado.put("jurosSimples", calcularJurosSimples(valor, taxa, parcelas));
        resultado.put("jurosCompostos", calcularJurosCompostos(valor, taxa, parcelas));

        return resultado;
    }

    // ----------------------------------------------------------------------
    // JUROS SIMPLES
    // Juros = Capital x Taxa x Tempo (mesmo valor de juros todo mês)
    // ----------------------------------------------------------------------
    private Map<String, Object> calcularJurosSimples(BigDecimal valor, BigDecimal taxa, int parcelas) {
        BigDecimal jurosTotal = valor.multiply(taxa).multiply(new BigDecimal(parcelas));
        BigDecimal valorTotal = valor.add(jurosTotal);
        BigDecimal valorParcela = valorTotal.divide(new BigDecimal(parcelas), 2, RoundingMode.HALF_UP);

        List<Map<String, Object>> tabela = new ArrayList<>();
        BigDecimal saldoDevedor = valor;
        BigDecimal jurosPorParcela = valor.multiply(taxa);
        BigDecimal amortizacaoPorParcela = valorTotal.subtract(jurosTotal).divide(new BigDecimal(parcelas), 2, RoundingMode.HALF_UP);

        for (int i = 1; i <= parcelas; i++) {
            saldoDevedor = saldoDevedor.subtract(amortizacaoPorParcela);
            if (saldoDevedor.compareTo(BigDecimal.ZERO) < 0) saldoDevedor = BigDecimal.ZERO;

            Map<String, Object> linha = new java.util.LinkedHashMap<>();
            linha.put("parcela", i);
            linha.put("valorParcela", arredondar(valorParcela));
            linha.put("juros", arredondar(jurosPorParcela));
            linha.put("amortizacao", arredondar(amortizacaoPorParcela));
            linha.put("saldoDevedor", arredondar(saldoDevedor));
            tabela.add(linha);
        }

        Map<String, Object> resultado = new java.util.LinkedHashMap<>();
        resultado.put("valorParcela", arredondar(valorParcela));
        resultado.put("valorTotal", arredondar(valorTotal));
        resultado.put("jurosTotal", arredondar(jurosTotal));
        resultado.put("tabela", tabela);
        return resultado;
    }

    // ----------------------------------------------------------------------
    // JUROS COMPOSTOS (Tabela Price - parcelas fixas, o método mais usado
    // de fato em empréstimos e financiamentos reais)
    // Parcela = Valor x [ taxa x (1+taxa)^n ] / [ (1+taxa)^n - 1 ]
    // ----------------------------------------------------------------------
    private Map<String, Object> calcularJurosCompostos(BigDecimal valor, BigDecimal taxa, int parcelas) {
        MathContext mc = MathContext.DECIMAL64;

        BigDecimal umMaisTaxa = BigDecimal.ONE.add(taxa);
        BigDecimal fatorElevado = umMaisTaxa.pow(parcelas, mc);

        BigDecimal numerador = taxa.multiply(fatorElevado, mc);
        BigDecimal denominador = fatorElevado.subtract(BigDecimal.ONE, mc);

        BigDecimal valorParcela;
        if (denominador.compareTo(BigDecimal.ZERO) == 0) {
            // taxa = 0%, então não há juros: parcela é só o valor dividido igualmente
            valorParcela = valor.divide(new BigDecimal(parcelas), 2, RoundingMode.HALF_UP);
        } else {
            BigDecimal fatorParcela = numerador.divide(denominador, mc);
            valorParcela = valor.multiply(fatorParcela, mc).setScale(2, RoundingMode.HALF_UP);
        }

        List<Map<String, Object>> tabela = new ArrayList<>();
        BigDecimal saldoDevedor = valor;
        BigDecimal jurosTotal = BigDecimal.ZERO;

        for (int i = 1; i <= parcelas; i++) {
            BigDecimal jurosDaParcela = saldoDevedor.multiply(taxa, mc).setScale(2, RoundingMode.HALF_UP);
            BigDecimal amortizacaoDaParcela = valorParcela.subtract(jurosDaParcela);

            // Na última parcela, ajusta a amortização para zerar o saldo devedor
            // exatamente (evita sobrar/faltar centavos por arredondamento acumulado)
            if (i == parcelas) {
                amortizacaoDaParcela = saldoDevedor;
                valorParcela = amortizacaoDaParcela.add(jurosDaParcela);
            }

            saldoDevedor = saldoDevedor.subtract(amortizacaoDaParcela);
            if (saldoDevedor.compareTo(BigDecimal.ZERO) < 0) saldoDevedor = BigDecimal.ZERO;

            jurosTotal = jurosTotal.add(jurosDaParcela);

            Map<String, Object> linha = new java.util.LinkedHashMap<>();
            linha.put("parcela", i);
            linha.put("valorParcela", arredondar(valorParcela));
            linha.put("juros", arredondar(jurosDaParcela));
            linha.put("amortizacao", arredondar(amortizacaoDaParcela));
            linha.put("saldoDevedor", arredondar(saldoDevedor));
            tabela.add(linha);
        }

        BigDecimal valorTotal = valor.add(jurosTotal);

        Map<String, Object> resultado = new java.util.LinkedHashMap<>();
        resultado.put("valorParcela", arredondar(valorParcela));
        resultado.put("valorTotal", arredondar(valorTotal));
        resultado.put("jurosTotal", arredondar(jurosTotal));
        resultado.put("tabela", tabela);
        return resultado;
    }

    private BigDecimal arredondar(BigDecimal valor) {
        return valor.setScale(2, RoundingMode.HALF_UP);
    }
}
