/*
package com.example;

import org.springframework.boot.SpringBootConfiguration;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.SpringApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootConfiguration
@EnableAutoConfiguration
@ComponentScan
public class Aplicacao {
    public static void main(String[] args) {
        //InserirLivro.inserir();
        //ListarLivros.listar();
        SpringApplication.run(Aplicacao.class, args);
    }
}
*/

package com.bancodiamante;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class Aplicacao {

    public static void main(String[] args) {
        SpringApplication.run(Aplicacao.class, args);
    }

    // ======================================================================
    // SEED DATA - only runs ONCE, when the database is completely empty
    // Safe to leave active even with file-based H2 now: it will NOT touch
    // your data on restart once accounts already exist.
    // IMPORTANT: comment out this whole @Bean method when you switch to
    // MySQL at school if you don't want test accounts created there too.
    // ======================================================================
    @Bean
    CommandLineRunner initDatabase(UsuarioRepository repository) {
        return args -> {
            // Só semeia se o banco estiver completamente vazio (primeira execução)
            if (repository.count() > 0) {
                System.out.println("Banco já contém dados, pulando o seed de contas de teste.");
                return;
            }

            org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder encoder =
                    new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder();

            // Conta 1
            Usuario u1 = new Usuario();
            u1.setNomeCompleto("Ana Souza");
            u1.setEmail("ana@email.com");
            u1.setCpf("111.111.111-11");
            u1.setNumeroConta("100001");
            u1.setTipoConta("CORRENTE");
            u1.setSaldo(new java.math.BigDecimal("1500.00"));
            u1.setSenha(encoder.encode("123456"));
            u1.setObservacoes("Conta de teste seedada automaticamente.");

            // Conta 2
            Usuario u2 = new Usuario();
            u2.setNomeCompleto("Bruno Lima");
            u2.setEmail("bruno@email.com");
            u2.setCpf("222.222.222-22");
            u2.setNumeroConta("100002");
            u2.setTipoConta("POUPANCA");
            u2.setSaldo(new java.math.BigDecimal("500.00"));
            u2.setSenha(encoder.encode("123456"));
            u2.setObservacoes("Conta de teste seedada automaticamente.");

            // Conta 3
            Usuario u3 = new Usuario();
            u3.setNomeCompleto("Carla Mendes");
            u3.setEmail("carla@email.com");
            u3.setCpf("333.333.333-33");
            u3.setNumeroConta("100003");
            u3.setTipoConta("CORRENTE");
            u3.setSaldo(new java.math.BigDecimal("3200.50"));
            u3.setSenha(encoder.encode("123456"));
            u3.setObservacoes("Conta de teste seedada automaticamente.");

            // Conta 4
            Usuario u4 = new Usuario();
            u4.setNomeCompleto("Daniel Costa");
            u4.setEmail("daniel@email.com");
            u4.setCpf("444.444.444-44");
            u4.setNumeroConta("100004");
            u4.setTipoConta("POUPANCA");
            u4.setSaldo(new java.math.BigDecimal("0.00"));
            u4.setSenha(encoder.encode("123456"));
            u4.setObservacoes("Conta de teste seedada automaticamente.");

            // Salva as contas de teste apenas na primeira execução
            repository.saveAll(List.of(u1, u2, u3, u4));
            System.out.println("Contas de teste carregadas no banco H2 com sucesso! (senha de todas: 123456)");
        };
    }
}