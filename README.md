# 🏥 Sistema de Gestão de Plano de Saúde (Web Full-Stack)

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

Uma aplicação web completa para o gerenciamento de um Plano de Saúde. O projeto é dividido em duas camadas: um **Backend (API REST)** construído com Java e Spring Boot, e um **Frontend SPA (Single Page Application)** construído com HTML, CSS e JavaScript puro para consumir a API.

## 🏗️ Arquitetura e Padrões de Projeto

O sistema foi desenhado aplicando boas práticas de engenharia de software:

*   **Backend (Spring Boot):** Utilização de Spring Web para a criação da API REST, Spring Data JPA (Hibernate) para persistência no banco de dados relacional e Jakarta Validation para validação de dados (ex: campos `@NotNull`).
*   **Frontend (Vanilla JS):** Arquitetura SPA (Single Page Application) sem o uso de frameworks pesados. O JavaScript foi estruturado utilizando **Classes e Herança** (como `Pessoa` -> `Paciente`, e `EstabelecimentoSaude` -> `Clinica`), demonstrando forte domínio de Orientação a Objetos.
*   **Integração:** Comunicação via requisições assíncronas `fetch` (HTTP GET, POST, PUT, DELETE) para o CRUD.

<img width="3312" height="1553" alt="planosaude" src="https://github.com/user-attachments/assets/cf9ccc72-6298-4f23-b5ad-6a461b32410a" />



## 🚀 Funcionalidades Principais

A aplicação atualmente conta com os módulos de Paciente e Consulta totalmente funcionais, além de uma demonstração de OOP:

*   **Módulo de Pacientes:** Cadastro, Listagem, Edição e Exclusão (CRUD completo). Validação de dados no backend.
*   **Módulo de Consultas:** Agendamento, Listagem, Alteração de status e Exclusão. Integração com IDs de Pacientes, Médicos e Clínicas.
*   **Demonstração de Classes (Alocação):** Uma página no frontend que instancia todas as classes do sistema em JavaScript (Hospitais, Laboratórios, Exames, Internações) e exibe os objetos em formato de texto e JSON, validando a modelagem do diagrama UML.
*   **Interface Responsiva:** Navegação fluida em abas e formulários estilizados.

## 🛠️ Tecnologias Utilizadas

**Backend:**
*   Java 17+
*   Spring Boot (Web, Data JPA)
*   Hibernate / Banco de Dados (H2, MySQL ou PostgreSQL)
*   Lombok (redução de código boilerplate)
*   Maven

**Frontend:**
*   HTML5 e CSS3
*   JavaScript (ES6+)
*   Fetch API (Comunicação com o Backend)

## ⚙️ Como Executar o Projeto

### 1. Rodando o Backend (API)
1. Certifique-se de ter o Java e o Maven instalados.
2. Clone o repositório.
3. Acesse a pasta do backend e configure o seu banco de dados no arquivo `src/main/resources/application.properties`.
4. Execute a aplicação Spring Boot (pelo terminal com `mvn spring-boot:run` ou pela sua IDE favorita).
5. A API estará disponível, por padrão, em `http://localhost:8080/api/planosaude`.

### 2. Rodando o Frontend
1. Na pasta do frontend, certifique-se de que a variável `API` no arquivo `script.js` está apontando para o endereço correto do backend (ex: `var API = "http://localhost:8080/api/planosaude";`).
2. Como o frontend é feito em HTML/CSS/JS puro, basta abrir o arquivo `index.html` no seu navegador. 
*(Dica: Usar a extensão "Live Server" no VS Code facilita esse processo).*

## 💻 Destaques do Código

### Backend: Entidade Consulta (Spring Boot)
Exemplo de como as validações e mapeamentos ORM foram implementados de forma limpa:

```java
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
    private String status; // AGENDADA, CONFIRMADA, CANCELADA, REALIZADA

    @NotNull
    @Column(name = "paciente_id", nullable = false)
    private Long pacienteId;
    
    // ... outros campos
}
```

### Frontend: Integração com a API (Fetch API)
Exemplo do consumo da API para cadastrar um novo paciente:

```javascript
function salvarPaciente() {
    var paciente = {
        nome: document.getElementById("pac_nome").value.trim(),
        cpf: document.getElementById("pac_cpf").value.trim(),
        dataNascimento: document.getElementById("pac_data").value,
        // ...
    };

    fetch(API + "/paciente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente)
    })
    .then(res => res.json())
    .then(novo => {
        document.getElementById("saida_paciente").innerHTML = "✔ Paciente incluído!";
    })
    .catch(err => console.error("Erro ao incluir paciente: ", err));
}
```

---
Desenvolvido por [Nicole Marina Pifer Campari](https://github.com/NicoleMarina00)
