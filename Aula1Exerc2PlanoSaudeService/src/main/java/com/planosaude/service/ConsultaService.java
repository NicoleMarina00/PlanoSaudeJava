package com.planosaude.service;

import com.planosaude.model.Consulta;
import com.planosaude.repository.ConsultaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ConsultaService {

    private final ConsultaRepository consultaRepository;

    public List<Consulta> listarTodas() {
        return consultaRepository.findAll();
    }

    public List<Consulta> listarPorPaciente(Long pacienteId) {
        return consultaRepository.findByPacienteId(pacienteId);
    }

    public Consulta buscarPorId(Long id) {
        return consultaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Consulta nao encontrada. ID = " + id));
    }

    public Consulta salvar(Consulta consulta) {
        if (consulta.getStatus() == null || consulta.getStatus().isBlank()) {
            consulta.setStatus("AGENDADA");
        }
        return consultaRepository.save(consulta);
    }

    public Consulta atualizar(Long id, Consulta consultaAtualizada) {
        Consulta consulta = buscarPorId(id);
        consulta.setDataHora(consultaAtualizada.getDataHora());
        consulta.setStatus(consultaAtualizada.getStatus());
        consulta.setObservacoes(consultaAtualizada.getObservacoes());
        consulta.setPacienteId(consultaAtualizada.getPacienteId());
        consulta.setMedicoId(consultaAtualizada.getMedicoId());
        consulta.setClinicaId(consultaAtualizada.getClinicaId());
        return consultaRepository.save(consulta);
    }

    public void excluir(Long id) {
        Consulta consulta = buscarPorId(id);
        consultaRepository.delete(consulta);
    }
}