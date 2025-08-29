import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function QuizScreen() {
  return (
    <View style={styles.container}>
      {/* Container para a Pergunta */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>
          Esse é o meu portifólio pessoal de projetos, que levam ao meu GitHub
        </Text>
      </View>

      {/* Container para as Alternativas */}
      <View style={styles.optionsContainer}>
        {/* Usamos TouchableOpacity para dar feedback de toque */}
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>A) EmpreGO</Text>
          <Text style={styles.descricao}>EmpreGO — Plataforma feita com Python e Flask (HTML, CSS, JavaScript, Bootstrap) para conectar empresas e candidatos em Itapeva-SP. Usuários podem buscar vagas e enviar currículos; empresas publicam e gerenciam vagas; administradores controlam empresas e status dos anúncios.</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>B) Gerador de Ideias de Negócios</Text>
          <Text style={styles.descricao}>Uma ferramenta para gerar ideias de negócios de forma automatizada. Poderia ser um script ou app que reúne insights ou sugestões de nichos, baseada em inputs do usuário.</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>C) NutAI</Text>
          <Text style={styles.descricao}>Nutricionista de IA que sugere receitas personalizadas de acordo com as preferências e necessidades do usuário. Funciona como backend inteligente para geração de planos alimentares e cardápios.</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>D) Localiza.com</Text>
          <Text style={styles.descricao}>Aplicação web desenvolvida em Python, estruturada com app.py, templates e static, sugerindo uso de Flask. O objetivo é oferecer um sistema de localização ou consulta online, hospedado no Vercel.</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Faz o container principal ocupar a tela inteira
    backgroundColor: '#f0f8ff',
    padding: 16, // Um espaçamento geral nas bordas da tela
  },
  questionContainer: {
    flex: .5, // Faz este container ocupar metade do espaço disponível
    backgroundColor: '#f0f8ff',
    borderRadius: 12,
    padding: 16,
    justifyContent: 'center', // Centraliza o conteúdo (o Text) na vertical
    marginBottom: 20, // Uma margem para separar da área de opções
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center', // Centraliza o texto dentro do componente Text
  },
  optionsContainer: {
    flex: 1, // Faz este container ocupar a outra metade do espaço
    justifyContent: 'space-around', // Distribui as opções com espaço igual ao redor
  },
  option: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    width: '80%',
    alignSelf: 'center',
    
  },
  optionText: {
    fontSize: 18,
  },
  descricao: {
    marginStart: 22,
    marginTop: 8,
  }
});