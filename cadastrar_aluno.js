import { supabase } from '../../../supabaseClient.js'; //Chamando o banco

// Preview da foto do aluno
const fotoInput = document.getElementById('foto');
const preview = document.getElementById('previewFoto');

fotoInput.addEventListener('change', function() {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Função de cadastro no Supabase
async function cadastrarAluno() {
  const nome = document.getElementById('nome').value;
  const cpf = document.getElementById('cpf').value;
  const data_nascimento = document.getElementById('dataNascimento').value;

  const dataFormatada = new Date(data_nascimento).toISOString().split('T')[0];


  const { error } = await supabase
    .from('alunos_autorizados')
    .insert([{ nome, cpf, data_nascimento:dataFormatada }]);

  if (error) {
    alert('❌ Erro ao cadastrar aluno: ' + error.message);
  } else {
    alert('✅ Aluno cadastrado com sucesso!');
  }
}

// Captura o envio do formulário
document.getElementById('cadastroForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  await cadastrarAluno();
});

