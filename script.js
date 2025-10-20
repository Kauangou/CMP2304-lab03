class Aluno {
    constructor(nome, idade, curso, notaFinal) {
        this.nome = nome;
        this.idade = Number(idade);
        this.curso = curso;
        this.notaFinal = Number(notaFinal);
    }

    isAprovado() {
        return this.notaFinal >= 7;
    }

    toString() {
        return `${this.nome} | ${this.idade} anos | ${this.curso} | Nota: ${this.notaFinal} | Aprovado: ${this.isAprovado()}`;
    }
}

// Estado em memória
let alunos = []
let indiceEdicao = null;

const form = document.getElementById('form-aluno');
const campoNome = document.getElementById('nome');
const campoIdade = document.getElementById('idade');
const campoCurso = document.getElementById('curso');
const campoNota = document.getElementById('notaFinal');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelarEdicao = document.getElementById('btn-cancelar-edicao');
const tbody = document.getElementById('tbody-alunos');

const saidaRelatorios = document.getElementById('saida-relatorios');
const btnAprovados = document.getElementById('btn-aprovados');
const btnMediaNotas = document.getElementById('btn-media-notas');
const btnMediaIdades = document.getElementById('btn-media-idades');
const btnOrdemAlfabetica = document.getElementById('btn-ordem-alfabetica');
const btnQtdPorCurso = document.getElementById('btn-qtd-por-curso');

form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    const nome = campoNome.value.trim();
    const idade = Number(campoIdade.value);
    const curso = campoCurso.value;
    const notaFinal = Number(campoNota.value);

    if (!nome || !curso || Number.isNaN(idade) || Number.isNaN(notaFinal)) {
        alert('Preencha todos os campos corretamente.');
        return;
    }

    if (indiceEdicao === null) {
        const novo = new Aluno(nome, idade, curso, notaFinal);
        alunos.push(novo);
        console.log('Salvo com sucesso:', novo.toString());
    } else {
        alunos[indiceEdicao] = new Aluno(nome, idade, curso, notaFinal);
        console.log('Atualizado com sucesso:', alunos[indiceEdicao].toString());
        indiceEdicao = null;
        btnSalvar.textContent = 'Cadastrar';
        btnCancelarEdicao.hidden = true;
    }

    form.reset();
    renderTabela();
});

btnCancelarEdicao.addEventListener('click', () => {
    indiceEdicao = null;
    form.reset();
    btnSalvar.textContent = 'Cadastrar';
    btnCancelarEdicao.hidden = true;
});

const renderTabela = () => {
    tbody.innerHTML = '';
    alunos.forEach((aluno, index) => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${aluno.nome}</td>
            <td>${aluno.idade}</td>
            <td>${aluno.curso}</td>
            <td>${aluno.notaFinal}</td>
            <td>${aluno.isAprovado() ? 'Sim' : 'Não'}</td>
            <td>
              <button data-acao="editar" data-index="${index}">Editar</button>
              <button data-acao="excluir" data-index="${index}">Excluir</button>
            </td>
        `;

        tbody.appendChild(tr);
    });
};

tbody.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const index = Number(btn.getAttribute('data-index'));
    const acao = btn.getAttribute('data-acao');

    if (acao === 'editar') {
        editarAluno(index);
    } else if (acao === 'excluir') {
        excluirAluno(index);
    }
});

const editarAluno = (index) => {
    const a = alunos[index];
    campoNome.value = a.nome;
    campoIdade.value = a.idade;
    campoCurso.value = a.curso;
    campoNota.value = a.notaFinal;
    indiceEdicao = index;
    btnSalvar.textContent = 'Salvar alterações';
    btnCancelarEdicao.hidden = false;
};

const excluirAluno = (index) => {
    const a = alunos[index];
    alunos.splice(index, 1);
    console.log('Excluído com sucesso:', a.toString());
    renderTabela();
};

// Relatórios
btnAprovados.addEventListener('click', () => {
    const aprovados = alunos.filter(a => a.isAprovado());
    mostrarSaida('Alunos aprovados', aprovados.map(a => a.toString()).join('\n'));
});

btnMediaNotas.addEventListener('click', () => {
    const mediaNotas = alunos.length ? alunos.map(a => a.notaFinal).reduce((s, n) => s + n, 0) / alunos.length : 0;
    mostrarSaida('Média das notas', mediaNotas.toFixed(2));
});

btnMediaIdades.addEventListener('click', () => {
    const mediaIdades = alunos.length ? alunos.map(a => a.idade).reduce((s, n) => s + n, 0) / alunos.length : 0;
    mostrarSaida('Média das idades', mediaIdades.toFixed(2));
});

btnOrdemAlfabetica.addEventListener('click', () => {
    const nomesOrdenados = alunos.map(a => a.nome).sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' })).join('\n');
    mostrarSaida('Nomes em ordem alfabética', nomesOrdenados);
});

btnQtdPorCurso.addEventListener('click', () => {
    const quantidadePorCurso = alunos.reduce((acc, a) => {
        acc[a.curso] = (acc[a.curso] || 0) + 1;
        return acc;
    }, {});

    const quantidadePorCursoStr = [
        `JavaScript: ${quantidadePorCurso['JavaScript'] ?? 0}`,
        `Java: ${quantidadePorCurso['Java'] ?? 0}`,
        `Python: ${quantidadePorCurso['Python'] ?? 0}`,
    ].join('\n');
    mostrarSaida('Quantidade por curso', quantidadePorCursoStr);
});

const mostrarSaida = (titulo, conteudo) => {
    saidaRelatorios.textContent = `>>> ${titulo}\n${conteudo}`;
};

renderTabela();