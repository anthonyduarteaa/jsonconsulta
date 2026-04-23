function buscar_alunos() {
    fetch('dados.json')
        .then(response => response.json())
        .then(aaa => {
            celular = document.getElementById('lugar');

            aaa.forEach(pessoas => {
                let coluna = document.createElement('tr');

                coluna.innerHTML = 
                "<td>" + pessoas.nome + "</td>" +
                "<td>" + pessoas.idade + "</td>" +
                "<td>" + pessoas.personalidade + "</td>";
            celular.appendChild(coluna);
            });
        })
}