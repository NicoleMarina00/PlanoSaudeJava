package com.planosaude.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "consulta")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Consulta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    @Column(name = "data_hora", nullable = false)
    private LocalDateTime dataHora;

    @NotBlank
    @Column(nullable = false)
    private String status;       // AGENDADA, CONFIRMADA, CANCELADA, REALIZADA

    @Column(length = 500)
    private String observacoes;

    // FKs logicas para o diagrama
    @NotNull
    @Column(name = "paciente_id", nullable = false)
    private Long pacienteId;

    @Column(name = "medico_id")
    private Long medicoId;

    @Column(name = "clinica_id")
    private Long clinicaId;
}