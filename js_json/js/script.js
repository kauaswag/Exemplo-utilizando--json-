const corpoDaTabela = document.querySelector("#corpoDaTabela");

fetch("dadosAlunos.json")
    .then((response) => response.json())
    .then((data) => {
        data.alunos.forEach((aluno) => {
            const nasc = new Date(`${aluno.nascimento}`);
            const nascFormatado = nasc.toLocaleDateString('pt-BR', { timeZone: 'UTC' });

            corpoDaTabela.innerHTML += `
                <tr>
                    <td>${aluno.nome}</td>
                    <td>${aluno.nascimento}</td>
                    <td>${nascFormatado}</td>
                    <td>${aluno.email}</td>
                    <td>${aluno.Cpf}</td>
                </tr>
            `;
        });
    })
    .catch((error) => console.log("Erro ao carregar dados:", error));
