import { AnswerType } from "@/models";
import { generateWorkout } from "@/services/ia/Generator";
import { styles } from "@/styles";
import { MotiView } from 'moti';
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [userInput, setUserInput] = useState<string>("");
  const [answer, setAnswer] = useState<AnswerType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handlePress = async () => {
    if (userInput.trim().length < 5) {
      Alert.alert("Atenção", "Por favor, descreva seu treino com mais detalhes.");
      return;
    }

    setIsLoading(true);
    const currentInput = userInput;
    setUserInput("");

    try {
      const result = await generateWorkout(currentInput);
      setAnswer(result as AnswerType);
    } catch (e) {
      Alert.alert("Erro", "Não foi possível gerar o treino. Tente novamente.");
      setAnswer(null);
      setUserInput(currentInput); // Restaura o input em caso de erro
    }

    setIsLoading(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Train Me</Text>
        <Text style={styles.subtitle}>Sistema Inteligente de Geração de Treinos</Text>
      </View>

      <ScrollView style={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/*Input do usuario */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Descrição do Treino</Text>
          <Text style={styles.instructionText}>Descreva o tipo de treino desejado, grupos musculares, nível de experiência, etc.</Text>
          
          <TextInput
            style={styles.input}
            value={userInput}
            onChangeText={setUserInput}
            placeholder="Ex: Treino de peito e tríceps para iniciante, segunda-feira..."
            placeholderTextColor="#999999"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handlePress}
            disabled={isLoading}
          >
            {isLoading ? (
              <View >
                <ActivityIndicator size="small" color="#ffffff" />
                <Text style={styles.buttonText}>Processando...</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Gerar Treino</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Resposta Vazia */}
        {!answer && !isLoading && (
          <View style={styles.emptyResponse}>
            <Text style={styles.emptyText}>
              Preencha a descrição acima para gerar seu treino personalizado.
            </Text>
          </View>
        )}

        {/* Resultado */}
        {answer && (
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: "timing", duration: 300 }}
            style={styles.resultSection}
          >
            {/* Motivação */}
            <View style={styles.motivationCard}>
              <Text style={styles.cardTitle}>Motivação</Text>
              <Text style={styles.motivationText}>{answer.motivacao}</Text>
            </View>

            {/* Exercícios */}
            <View style={styles.exercisesCard}>
              <Text style={styles.cardTitle}>
                Exercícios ({answer.treino.length} itens)
              </Text>
              
              {answer.treino.map((item, index) => (
                <View key={index} style={styles.exerciseItem}>
                  <View style={styles.exerciseHeader}>
                    <Text style={styles.exerciseNumber}>{index + 1}</Text>
                    <Text style={styles.exerciseName}>{item.exercicio}</Text>
                  </View>
                  
                  <View style={styles.exerciseDetails}>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Séries:</Text>
                      <Text style={styles.detailValue}>{item.series}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Repetições:</Text>
                      <Text style={styles.detailValue}>{item.repeticoes}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            {/* Botão para novo treino */}
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => {
                setAnswer(null);
                setUserInput("");
              }}
            >
              <Text style={styles.secondaryButtonText}>Gerar Novo Treino</Text>
            </TouchableOpacity>
          </MotiView>
        )}
      </ScrollView>
    </View>
  );
}

