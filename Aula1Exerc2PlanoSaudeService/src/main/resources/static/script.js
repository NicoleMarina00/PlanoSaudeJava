var API = "/api/planosaude";

/* ===== Modelo: Pessoa ===== */
class Pessoa {
    constructor(nome, cpf, dataNascimento, telefone, endereco) {
        this.id = null;
        this.nome = nome; this.cpf = cpf;
        this.dataNascimento = dataNascimento;
        this.telefone = telefone; this.endereco = endereco;
    }
    getNome() { return this.nome; }
    setNome(n) { this.nome = n; }
    getCpf() { return this.cpf; }
    setCpf(c) { this.cpf = c; }
    toString() { return `Pessoa(id=${this.id}, ${this.nome}, cpf=${this.cpf})`; }
}

class Paciente extends Pessoa {
    constructor(nome, cpf, dataNascimento, telefone, endereco, numeroCarteirinha) {
        super(nome, cpf, dataNascimento, telefone, endereco);
        this.numeroCarteirinha = numeroCarteirinha;
    }
    toString() { return `Paciente(id=${this.id}, ${this.nome}, cart=${this.numeroCarteirinha})`; }
}

class Medico extends Pessoa {
    constructor(nome, cpf, dataNascimento, telefone, endereco, crm, especialidade) {
        super(nome, cpf, dataNascimento, telefone, endereco);
        this.crm = crm; this.especialidade = especialidade;
    }
    solicitarExame(paciente, tipo) {
        return new Exame(tipo, new Date().toISOString().split("T")[0], null, paciente.id);
    }
    toString() { return `Medico(id=${this.id}, ${this.nome}, CRM=${this.crm})`; }
}

/* ===== Modelo: Estabelecimento + contrato Credenciado ===== */
class Credenciado {
    verificarCredenciamento() { return true; }
}

class EstabelecimentoSaude {
    constructor(nome, cnpj, endereco, telefone) {
        this.id = null;
        this.nome = nome; this.cnpj = cnpj;
        this.endereco = endereco; this.telefone = telefone;
    }
    getNome() { return this.nome; }
    setNome(n) { this.nome = n; }
    toString() { return `Estabelecimento(id=${this.id}, ${this.nome}, CNPJ=${this.cnpj})`; }
}
Object.assign(EstabelecimentoSaude.prototype, Credenciado.prototype);

class Hospital extends EstabelecimentoSaude {
    constructor(nome, cnpj, endereco, telefone, capacidadeLeitos) {
        super(nome, cnpj, endereco, telefone);
        this.capacidadeLeitos = capacidadeLeitos;
    }
    internarPaciente(p, motivo) {
        return new Internacao(new Date().toISOString().split("T")[0], null, motivo, p.id, this.id);
    }
    toString() { return `Hospital(id=${this.id}, ${this.nome}, leitos=${this.capacidadeLeitos})`; }
}

class Clinica extends EstabelecimentoSaude {
    constructor(nome, cnpj, endereco, telefone, especialidades) {
        super(nome, cnpj, endereco, telefone);
        this.especialidades = especialidades || [];
    }
    agendarConsulta(paciente, medico, dataHora) {
        return new Consulta(dataHora, "AGENDADA", "", paciente.id, medico.id, this.id);
    }
    toString() { return `Clinica(id=${this.id}, ${this.nome}, esp=${this.especialidades.join("/")})`; }
}

class Laboratorio extends EstabelecimentoSaude {
    constructor(nome, cnpj, endereco, telefone, tiposExames) {
        super(nome, cnpj, endereco, telefone);
        this.tiposExames = tiposExames || [];
    }
    realizarExame(exame) {
        exame.registrarResultado("Resultado pendente");
        return `Exame '${exame.tipo}' executado no ${this.nome}`;
    }
    toString() { return `Laboratorio(id=${this.id}, ${this.nome}, exames=${this.tiposExames.join("/")})`; }
}

/* ===== Modelo: Eventos (alinhados ao SpringBoot) ===== */
class Consulta {
    constructor(dataHora, status, observacoes, pacienteId, medicoId, clinicaId) {
        this.id = null;
        this.dataHora = dataHora;
        this.status = status;
        this.observacoes = observacoes;
        this.pacienteId = pacienteId;
        this.medicoId = medicoId;
        this.clinicaId = clinicaId;
    }
    confirmar() { this.status = "CONFIRMADA"; }
    cancelar()  { this.status = "CANCELADA"; }
    toString() {
        return `Consulta(id=${this.id}, data=${this.dataHora}, status=${this.status}, pac=${this.pacienteId}, med=${this.medicoId}, cli=${this.clinicaId})`;
    }
}

class Exame {
    constructor(tipo, dataRealizacao, resultado, pacienteId) {
        this.tipo = tipo; this.dataRealizacao = dataRealizacao;
        this.resultado = resultado; this.pacienteId = pacienteId;
    }
    registrarResultado(r) { this.resultado = r; }
    toString() { return `Exame(${this.tipo}, pac=${this.pacienteId}, res=${this.resultado})`; }
}

class Internacao {
    constructor(dataEntrada, dataSaida, motivo, pacienteId, hospitalId) {
        this.dataEntrada = dataEntrada; this.dataSaida = dataSaida;
        this.motivo = motivo; this.pacienteId = pacienteId; this.hospitalId = hospitalId;
    }
    alta() { this.dataSaida = new Date().toISOString().split("T")[0]; }
    toString() { return `Internacao(pac=${this.pacienteId}, hosp=${this.hospitalId}, motivo=${this.motivo})`; }
}

class Tratamento {
    constructor(descricao, dataInicio, dataFim) {
        this.descricao = descricao; this.dataInicio = dataInicio; this.dataFim = dataFim;
    }
    iniciar()  { this.dataInicio = new Date().toISOString().split("T")[0]; }
    encerrar() { this.dataFim = new Date().toISOString().split("T")[0]; }
    toString() { return `Tratamento(${this.descricao})`; }
}

/* ===== Modelo: Agregado ===== */
class PlanoSaude {
    constructor(nome, cnpj, telefone, endereco) {
        this.nome = nome; this.cnpj = cnpj; this.telefone = telefone; this.endereco = endereco;
        this.pacientes = []; this.credenciados = [];
    }
    cadastrarPaciente(p) { this.pacientes.push(p); return `Paciente ${p.nome} cadastrado no plano ${this.nome}`; }
    credenciar(e)        { this.credenciados.push(e); return `${e.nome} credenciado ao plano ${this.nome}`; }
    toString() { return `PlanoSaude(${this.nome}, pac=${this.pacientes.length}, cred=${this.credenciados.length})`; }
}

/* ===== Controllers (gerenciam IDs, como o banco faria) ===== */
class PacienteCtrl {
    constructor() { this.lista = []; this.proximoId = 1; }
    cadastrar(p) {
        if (!p.nome || !p.cpf || !p.numeroCarteirinha) throw new Error("Nome, CPF e Nº Carteirinha são obrigatórios.");
        if (this.lista.some(x => x.cpf === p.cpf)) throw new Error(`Já existe paciente com CPF ${p.cpf}`);
        p.id = this.proximoId++;
        this.lista.push(p);
        return p;
    }
    buscarPorId(id) { return this.lista.find(p => p.id === id); }
}

class ConsultaCtrl {
    constructor() { this.lista = []; this.proximoId = 1; }
    agendar(c) {
        if (!c.dataHora || !c.pacienteId || !c.medicoId || !c.clinicaId)
            throw new Error("Data, Paciente, Médico e Clínica são obrigatórios.");
        if (!pacienteCtrl.buscarPorId(c.pacienteId))
            throw new Error(`Paciente ID ${c.pacienteId} não existe.`);
        c.id = this.proximoId++;
        this.lista.push(c);
        return c;
    }
}

class PlanoSaudeCtrl {
    constructor() {
        this.plano = new PlanoSaude("Plano Vida Saúde", "12.345.678/0001-99", "(11) 4000-1234", "Av. Central, 1000");
    }
    listarCredenciados() { return this.plano.credenciados; }
}

/* ===== Instâncias globais ===== */
var pacienteCtrl = new PacienteCtrl();
var consultaCtrl = new ConsultaCtrl();
var planoSaudeCtrl = new PlanoSaudeCtrl();
var ultimaAlocacao = null;

/* ===== SPA ===== */
function showPage(id) {
    var pgs = document.getElementsByClassName("page");
    for (var i = 0; i < pgs.length; i++) pgs[i].style.display = "none";
    document.getElementById(id).style.display = "block";
}
function log(m) { console.log("[LOG]", m); }

/* ===== Alocação automática (new) ===== */
function alocarTodasAsClasses() {
    var plano = new PlanoSaude("Plano Vida Saúde", "12.345.678/0001-99", "(11) 4000-1234", "Av. Central, 1000");
    var pac1  = new Paciente("Joao da Silva", "12345678901", "1990-05-15", "(11) 98888-1234", "Rua das Flores, 100", "PS-0001");
    var pac2  = new Paciente("Maria Souza", "98765432100", "1985-11-02", "(11) 97777-5555", "Av. Paulista, 1500", "PS-0002");
    var med1  = new Medico("Dr. Carlos Andrade", "11122233344", "1975-03-20", "(11) 95555-1111", "Rua X", "CRM-12345", "Cardiologia");
    var hosp  = new Hospital("Hospital São Lucas", "22.222.222/0001-22", "Av. Saúde, 200", "(11) 3000-2000", 250);
    var clin  = new Clinica("Clínica Vida Plena", "33.333.333/0001-33", "Rua Bem-Estar, 300", "(11) 3000-3000", ["Cardiologia", "Pediatria"]);
    var lab   = new Laboratorio("Lab Análises Ltda", "44.444.444/0001-44", "Rua Ciência, 400", "(11) 3000-4000", ["Hemograma", "Raio-X"]);

    // IDs manuais (simulando o que o banco faria)
    pac1.id = 100; pac2.id = 101; med1.id = 100;
    hosp.id = 100; clin.id = 100; lab.id = 100;

    var cons1  = new Consulta("2025-06-10T14:30", "AGENDADA", "Consulta de rotina", pac1.id, med1.id, clin.id);
    cons1.id = 100;
    var exa1   = new Exame("Hemograma", "2025-06-10", null, pac1.id);
    var inter1 = new Internacao("2025-06-11", null, "Observação cardíaca", pac1.id, hosp.id);
    var trat1  = new Tratamento("Tratamento cardíaco preventivo", "2025-06-11", null);

    plano.cadastrarPaciente(pac1);
    plano.cadastrarPaciente(pac2);
    plano.credenciar(hosp);
    plano.credenciar(clin);
    plano.credenciar(lab);
    med1.solicitarExame(pac1, "Hemograma");
    lab.realizarExame(exa1);
    hosp.internarPaciente(pac1, "Observação cardíaca");
    cons1.confirmar();

    ultimaAlocacao = { plano, pac1, pac2, med1, hosp, clin, lab, cons1, exa1, inter1, trat1 };

    document.getElementById("saida_alocacao").innerHTML =
        "=== INSTÂNCIAS CRIADAS COM new ===\n" +
        [plano, pac1, pac2, med1, hosp, clin, lab, cons1, exa1, inter1, trat1].join("\n") +
        "\n\n=== AÇÕES EXECUTADAS ===\n" +
        `✔ Consulta confirmada: ${cons1.status}\n` +
        `✔ ${exa1}\n✔ ${inter1}\n✔ ${trat1}\n` +
        "\n=== CREDENCIADOS DO PLANO ===\n" +
        plano.credenciados.map(c => "• " + c).join("\n");

    log("Alocação executada.");
}

function mostrarJSON() {
    if (!ultimaAlocacao) {
        document.getElementById("saida_alocacao").innerHTML = "⚠ Clique em 'Alocar' primeiro.";
        return;
    }
    var jsonPaciente = JSON.stringify(ultimaAlocacao.pac1, null, 2);
    var jsonConsulta = JSON.stringify(ultimaAlocacao.cons1, null, 2);
    document.getElementById("saida_alocacao").innerHTML =
        "=== Paciente — POST /api/planosaude/paciente ===\n" + jsonPaciente +
        "\n\n=== Consulta — POST /api/planosaude/consulta ===\n" + jsonConsulta;
}


/* =========================================================================
   PACIENTE — FETCH (CRUD completo)
   ========================================================================= */

/* GET listar */
function listarPacientes() {
    fetch(API + "/paciente")
        .then(res => res.json())
        .then(lista => {
            if (!lista.length) {
                document.getElementById("tabela_pacientes").innerHTML = "Nenhum paciente cadastrado.";
                return;
            }
            var html =
                "<table><tr>" +
                "<th>ID</th><th>Nome</th><th>CPF</th><th>Data Nasc.</th>" +
                "<th>Telefone</th><th>Endereço</th><th>Carteirinha</th><th>Ações</th>" +
                "</tr>";
            lista.forEach(p => {
                html +=
                    "<tr>" +
                    "<td>" + p.id + "</td>" +
                    "<td>" + p.nome + "</td>" +
                    "<td>" + p.cpf + "</td>" +
                    "<td>" + (p.dataNascimento || "") + "</td>" +
                    "<td>" + (p.telefone || "") + "</td>" +
                    "<td>" + (p.endereco || "") + "</td>" +
                    "<td>" + p.numeroCarteirinha + "</td>" +
                    "<td>" +
                    "<button class='btn btn-primario' onclick='carregarPacienteParaAlterar(" + p.id + ")'>Editar️</button>" +
                    "<button class='btn btn-perigo' onclick='excluirPaciente(" + p.id + ")'>Exluir</button>" +
                    "</td>" +
                    "</tr>";
            });
            document.getElementById("tabela_pacientes").innerHTML = html + "</table>";
            log("Listados " + lista.length + " pacientes");
        })
        .catch(err => {
            document.getElementById("tabela_pacientes").innerHTML = "⚠ Erro: " + err.message;
            log("Erro ao listar pacientes: " + err.message);
        });
}

/* POST incluir */
function salvarPaciente() {
    var paciente = {
        nome:              document.getElementById("pac_nome").value.trim(),
        cpf:               document.getElementById("pac_cpf").value.trim(),
        dataNascimento:    document.getElementById("pac_data").value,
        telefone:          document.getElementById("pac_telefone").value.trim(),
        endereco:          document.getElementById("pac_endereco").value.trim(),
        numeroCarteirinha: document.getElementById("pac_carteirinha").value.trim()
    };

    fetch(API + "/paciente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente)
    })
        .then(res => res.json())
        .then(novo => {
            document.getElementById("saida_paciente").innerHTML =
                "✔ Paciente incluído!\n\n" + JSON.stringify(novo, null, 2);
            log("Paciente incluído: id=" + novo.id);
        })
        .catch(err => {
            document.getElementById("saida_paciente").innerHTML = "⚠ Erro: " + err.message;
            log("Erro ao incluir paciente: " + err.message);
        });
}

/* PUT alterar */
function alterarPaciente() {
    var id = document.getElementById("pac_id").value;
    if (!id) {
        document.getElementById("saida_paciente").innerHTML = "⚠ Informe o ID para alterar.";
        return;
    }
    var paciente = {
        nome:              document.getElementById("pac_nome").value.trim(),
        cpf:               document.getElementById("pac_cpf").value.trim(),
        dataNascimento:    document.getElementById("pac_data").value,
        telefone:          document.getElementById("pac_telefone").value.trim(),
        endereco:          document.getElementById("pac_endereco").value.trim(),
        numeroCarteirinha: document.getElementById("pac_carteirinha").value.trim()
    };

    fetch(API + "/paciente/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente)
    })
        .then(res => res.json())
        .then(atualizado => {
            document.getElementById("saida_paciente").innerHTML =
                "✔ Paciente alterado!\n\n" + JSON.stringify(atualizado, null, 2);
            log("Paciente alterado: id=" + id);
        })
        .catch(err => {
            document.getElementById("saida_paciente").innerHTML = "⚠ Erro: " + err.message;
            log("Erro ao alterar paciente: " + err.message);
        });
}

/* DELETE excluir */
function excluirPaciente(id) {
    if (!confirm("Excluir paciente ID " + id + "?")) return;
    fetch(API + "/paciente/" + id, { method: "DELETE" })
        .then(res => {
            if (res.ok || res.status === 204) {
                log("Paciente excluído: id=" + id);
                listarPacientes();
            } else {
                throw new Error("Falha ao excluir (status " + res.status + ")");
            }
        })
        .catch(err => {
            document.getElementById("tabela_pacientes").innerHTML = "⚠ Erro: " + err.message;
            log("Erro ao excluir paciente: " + err.message);
        });
}

/* GET por ID — carrega form para alteração */
function carregarPacienteParaAlterar(id) {
    fetch(API + "/paciente/" + id)
        .then(res => res.json())
        .then(p => {
            document.getElementById("pac_id").value = p.id;
            document.getElementById("pac_nome").value = p.nome;
            document.getElementById("pac_cpf").value = p.cpf;
            document.getElementById("pac_data").value = p.dataNascimento || "";
            document.getElementById("pac_telefone").value = p.telefone || "";
            document.getElementById("pac_endereco").value = p.endereco || "";
            document.getElementById("pac_carteirinha").value = p.numeroCarteirinha || "";
            document.getElementById("titulo_paciente").innerHTML = "Alterar Paciente (ID " + p.id + ")";
            showPage("page_paciente");
            log("Paciente carregado: id=" + id);
        })
        .catch(err => log("Erro ao carregar paciente: " + err.message));
}

function limparFormPaciente() {
    ["pac_id","pac_nome","pac_cpf","pac_data","pac_telefone","pac_endereco","pac_carteirinha"]
        .forEach(id => document.getElementById(id).value = "");
    document.getElementById("titulo_paciente").innerHTML = "Cadastrar Paciente";
    document.getElementById("saida_paciente").innerHTML = "";
}

/* =========================================================================
   CONSULTA — FETCH
   ========================================================================= */

/* GET listar */
function listarConsultas() {
    fetch(API + "/consulta")
        .then(res => res.json())
        .then(lista => {
            if (!lista.length) {
                document.getElementById("tabela_consultas").innerHTML = "Nenhuma consulta cadastrada.";
                return;
            }
            var html =
                "<table><tr>" +
                "<th>ID</th><th>Data/Hora</th><th>Status</th><th>Observações</th>" +
                "<th>PacienteID</th><th>MédicoID</th><th>ClínicaID</th><th>Ações</th>" +
                "</tr>";
            lista.forEach(c => {
                html +=
                    "<tr>" +
                    "<td>" + c.id + "</td>" +
                    "<td>" + (c.dataHora || "") + "</td>" +
                    "<td>" + c.status + "</td>" +
                    "<td>" + (c.observacoes || "") + "</td>" +
                    "<td>" + c.pacienteId + "</td>" +
                    "<td>" + (c.medicoId || "") + "</td>" +
                    "<td>" + (c.clinicaId || "") + "</td>" +
                    "<td>" +
                    "<button class='btn btn-primario' onclick='carregarConsultaParaAlterar(" + c.id + ")'>Editar</button>" +
                    "<button class='btn btn-perigo' onclick='excluirConsulta(" + c.id + ")'>Excluir</button>" +
                    "</td>" +
                    "</tr>";
            });
            document.getElementById("tabela_consultas").innerHTML = html + "</table>";
            log("Listadas " + lista.length + " consultas");
        })
        .catch(err => {
            document.getElementById("tabela_consultas").innerHTML = "⚠ Erro: " + err.message;
            log("Erro ao listar consultas: " + err.message);
        });
}

/* POST incluir */
function salvarConsulta() {
    var consulta = {
        dataHora:    document.getElementById("con_data").value + ":00",
        status:      document.getElementById("con_status").value,
        observacoes: document.getElementById("con_obs").value.trim(),
        pacienteId:  parseInt(document.getElementById("con_pacienteId").value, 10),
        medicoId:    parseInt(document.getElementById("con_medicoId").value, 10),
        clinicaId:   parseInt(document.getElementById("con_clinicaId").value, 10)
    };

    fetch(API + "/consulta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(consulta)
    })
        .then(res => res.json())
        .then(nova => {
            document.getElementById("saida_consulta").innerHTML =
                "✔ Consulta incluída!\n\n" + JSON.stringify(nova, null, 2);
            log("Consulta incluída: id=" + nova.id);
        })
        .catch(err => {
            document.getElementById("saida_consulta").innerHTML = "⚠ Erro: " + err.message;
            log("Erro ao incluir consulta: " + err.message);
        });
}

/* PUT alterar */
function alterarConsulta() {
    var id = document.getElementById("con_id").value;
    if (!id) {
        document.getElementById("saida_consulta").innerHTML = "⚠ Informe o ID para alterar.";
        return;
    }
    var consulta = {
        dataHora:    document.getElementById("con_data").value + ":00",
        status:      document.getElementById("con_status").value,
        observacoes: document.getElementById("con_obs").value.trim(),
        pacienteId:  parseInt(document.getElementById("con_pacienteId").value, 10),
        medicoId:    parseInt(document.getElementById("con_medicoId").value, 10),
        clinicaId:   parseInt(document.getElementById("con_clinicaId").value, 10)
    };

    fetch(API + "/consulta/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(consulta)
    })
        .then(res => res.json())
        .then(atualizada => {
            document.getElementById("saida_consulta").innerHTML =
                "✔ Consulta alterada!\n\n" + JSON.stringify(atualizada, null, 2);
            log("Consulta alterada: id=" + id);
        })
        .catch(err => {
            document.getElementById("saida_consulta").innerHTML = "⚠ Erro: " + err.message;
            log("Erro ao alterar consulta: " + err.message);
        });
}

/* DELETE excluir */
function excluirConsulta(id) {
    if (!confirm("Excluir consulta ID " + id + "?")) return;
    fetch(API + "/consulta/" + id, { method: "DELETE" })
        .then(res => {
            if (res.ok || res.status === 204) {
                log("Consulta excluída: id=" + id);
                listarConsultas();
            } else {
                throw new Error("Falha ao excluir (status " + res.status + ")");
            }
        })
        .catch(err => {
            document.getElementById("tabela_consultas").innerHTML = "⚠ Erro: " + err.message;
            log("Erro ao excluir consulta: " + err.message);
        });
}

/* GET por ID — carrega form para alteração */
function carregarConsultaParaAlterar(id) {
    fetch(API + "/consulta/" + id)
        .then(res => res.json())
        .then(c => {
            document.getElementById("con_id").value = c.id;
            document.getElementById("con_data").value = c.dataHora ? c.dataHora.substring(0, 16) : "";
            document.getElementById("con_status").value = c.status;
            document.getElementById("con_obs").value = c.observacoes || "";
            document.getElementById("con_pacienteId").value = c.pacienteId;
            document.getElementById("con_medicoId").value = c.medicoId || "";
            document.getElementById("con_clinicaId").value = c.clinicaId || "";
            document.getElementById("titulo_consulta").innerHTML = "Alterar Consulta (ID " + c.id + ")";
            showPage("page_consulta");
            log("Consulta carregada: id=" + id);
        })
        .catch(err => log("Erro ao carregar consulta: " + err.message));
}

function limparFormConsulta() {
    ["con_id","con_data","con_obs","con_pacienteId","con_medicoId","con_clinicaId"]
        .forEach(id => document.getElementById(id).value = "");
    document.getElementById("con_status").value = "AGENDADA";
    document.getElementById("titulo_consulta").innerHTML = "Cadastrar Consulta";
    document.getElementById("saida_consulta").innerHTML = "";
}

/* ===== Init ===== */
window.addEventListener("DOMContentLoaded", function () {
    showPage("page_alocacao");
    log("Aplicação iniciada.");
});