package com.planosaude.controller;

import com.planosaude.model.Paciente;
import com.planosaude.service.PacienteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/planosaude/paciente")
@RequiredArgsConstructor
public class PacienteController {

    private final PacienteService pacienteService;

    // GET /api/planosaude/paciente
    @GetMapping
    public ResponseEntity<List<Paciente>> listarTodos() {
        return ResponseEntity.ok(pacienteService.listarTodos());
    }

    // GET /api/planosaude/paciente/{idPaciente}
    @GetMapping("/{idPaciente}")
    public ResponseEntity<Paciente> buscarPorId(@PathVariable Long idPaciente) {
        return ResponseEntity.ok(pacienteService.buscarPorId(idPaciente));
    }

    // GET /api/planosaude/paciente/cpf/{cpf}
    @GetMapping("/cpf/{cpf}")
    public ResponseEntity<Paciente> buscarPorCpf(@PathVariable String cpf) {
        return ResponseEntity.ok(pacienteService.buscarPorCpf(cpf));
    }

    // POST /api/planosaude/paciente
    @PostMapping
    public ResponseEntity<Paciente> criar(@Valid @RequestBody Paciente paciente) {
        Paciente novo = pacienteService.salvar(paciente);
        return ResponseEntity.status(HttpStatus.CREATED).body(novo);
    }

    // PUT /api/planosaude/paciente/{idPaciente}
    @PutMapping("/{idPaciente}")
    public ResponseEntity<Paciente> atualizar(@PathVariable Long idPaciente,
                                              @Valid @RequestBody Paciente paciente) {
        return ResponseEntity.ok(pacienteService.atualizar(idPaciente, paciente));
    }

    // DELETE /api/planosaude/paciente/{idPaciente}
    @DeleteMapping("/{idPaciente}")
    public ResponseEntity<Void> excluir(@PathVariable Long idPaciente) {
        pacienteService.excluir(idPaciente);
        return ResponseEntity.noContent().build();
    }
}