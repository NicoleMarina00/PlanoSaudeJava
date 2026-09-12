package com.planosaude.controller;

import com.planosaude.model.Consulta;
import com.planosaude.service.ConsultaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/planosaude/consulta")
@RequiredArgsConstructor
public class ConsultaController {

    private final ConsultaService consultaService;

    // GET /api/planosaude/consulta
    @GetMapping
    public ResponseEntity<List<Consulta>> listarTodas() {
        return ResponseEntity.ok(consultaService.listarTodas());
    }

    // GET /api/planosaude/consulta/{idConsulta}
    @GetMapping("/{idConsulta}")
    public ResponseEntity<Consulta> buscarPorId(@PathVariable Long idConsulta) {
        return ResponseEntity.ok(consultaService.buscarPorId(idConsulta));
    }

    // GET /api/planosaude/consulta/paciente/{pacienteId}
    @GetMapping("/paciente/{pacienteId}")
    public ResponseEntity<List<Consulta>> listarPorPaciente(@PathVariable Long pacienteId) {
        return ResponseEntity.ok(consultaService.listarPorPaciente(pacienteId));
    }

    // POST /api/planosaude/consulta
    @PostMapping
    public ResponseEntity<Consulta> criar(@Valid @RequestBody Consulta consulta) {
        Consulta nova = consultaService.salvar(consulta);
        return ResponseEntity.status(HttpStatus.CREATED).body(nova);
    }

    // PUT /api/planosaude/consulta/{idConsulta}
    @PutMapping("/{idConsulta}")
    public ResponseEntity<Consulta> atualizar(@PathVariable Long idConsulta,
                                              @Valid @RequestBody Consulta consulta) {
        return ResponseEntity.ok(consultaService.atualizar(idConsulta, consulta));
    }

    // DELETE /api/planosaude/consulta/{idConsulta}
    @DeleteMapping("/{idConsulta}")
    public ResponseEntity<Void> excluir(@PathVariable Long idConsulta) {
        consultaService.excluir(idConsulta);
        return ResponseEntity.noContent().build();
    }
}