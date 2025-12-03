// App.tsx
import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function App() {
  // Por enquanto valores fixos; depois vamos puxar do Firestore
  const streakDias = 0;
  const streakHoras = 0;

  return (
    <LinearGradient
      colors={["#05020B", "#050816", "#02010A"]}
      style={styles.gradientBackground}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* TOPO – Identidade */}
          <View style={styles.header}>
            <View>
              <Text style={styles.appTitle}>LOOSHBLOCK</Text>
              <Text style={styles.appSubtitle}>Sentinela da sua atenção</Text>
            </View>
            <View style={styles.symbolContainer}>
              <Text style={styles.symbolOuter}>◌</Text>
              <Text style={styles.symbolInner}>●</Text>
            </View>
          </View>

          {/* CARD DE STREAK */}
          <View style={styles.streakCardWrapper}>
            <LinearGradient
              colors={["#1B1030", "#120B22"]}
              style={styles.streakCard}
            >
              <Text style={styles.streakLabel}>Streak atual</Text>

              <View style={styles.streakValuesRow}>
                <Text style={styles.streakValue}>{streakDias}</Text>
                <Text style={styles.streakUnit}>dias</Text>
                <Text style={styles.streakSeparator}>•</Text>
                <Text style={styles.streakValueSmall}>{streakHoras}</Text>
                <Text style={styles.streakUnit}>h</Text>
              </View>

              <Text style={styles.streakDescription}>
                Desde a última queda registrada.
              </Text>
              <Text style={styles.streakQuote}>
                Sua energia está sob observação, não sob julgamento.
              </Text>
            </LinearGradient>
          </View>

          {/* BLOCO – COMO VOCÊ SE SENTE HOJE? */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Como você se sente hoje?</Text>
            <Text style={styles.sectionSubtitle}>
              Isso não é para o app. É para você.
            </Text>

            <View style={styles.moodRow}>
              <TouchableOpacity style={[styles.moodButton, styles.moodGood]}>
                <Text style={styles.moodText}>Firme</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.moodButton, styles.moodMid]}>
                <Text style={styles.moodText}>Oscilando</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.moodButton, styles.moodLow]}>
                <Text style={styles.moodText}>Caí hoje</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* AÇÕES PRINCIPAIS */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Próximo passo</Text>
            <Text style={styles.sectionSubtitle}>
              A Sentinela só funciona se você olhar para dentro.
            </Text>

            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Iniciar Ritual do Dia</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Registrar Queda</Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={styles.linkText}>Ver minha jornada</Text>
            </TouchableOpacity>
          </View>

          {/* RODAPÉ */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Loosh não é brincadeira. A Sentinela está com você.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 32,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  appTitle: {
    fontSize: 20,
    letterSpacing: 3,
    color: "#F8F5FF",
    fontWeight: "700",
  },
  appSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "rgba(230, 225, 255, 0.7)",
  },
  symbolContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  symbolOuter: {
    color: "rgba(199,179,255,0.6)",
    fontSize: 22,
  },
  symbolInner: {
    position: "absolute",
    color: "#F5F0FF",
    fontSize: 10,
  },
  streakCardWrapper: {
    marginBottom: 28,
  },
  streakCard: {
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "rgba(158, 123, 255, 0.35)",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  streakLabel: {
    fontSize: 14,
    color: "rgba(230, 225, 255, 0.85)",
    marginBottom: 8,
  },
  streakValuesRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 8,
  },
  streakValue: {
    fontSize: 32,
    color: "#FDFBFF",
    fontWeight: "700",
  },
  streakValueSmall: {
    fontSize: 24,
    color: "#FDFBFF",
    fontWeight: "600",
    marginLeft: 4,
  },
  streakUnit: {
    fontSize: 14,
    color: "rgba(230, 225, 255, 0.8)",
    marginLeft: 4,
  },
  streakSeparator: {
    fontSize: 12,
    color: "rgba(230, 225, 255, 0.5)",
    marginHorizontal: 10,
    marginBottom: 4,
  },
  streakDescription: {
    fontSize: 12,
    color: "rgba(224, 215, 255, 0.85)",
    marginBottom: 4,
  },
  streakQuote: {
    fontSize: 12,
    color: "rgba(208, 194, 255, 0.9)",
    fontStyle: "italic",
  },
  section: {
    marginBottom: 26,
  },
  sectionTitle: {
    fontSize: 16,
    color: "#F3EEFF",
    fontWeight: "600",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "rgba(210, 205, 245, 0.85)",
    marginBottom: 14,
  },
  moodRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  moodButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  moodGood: {
    borderColor: "rgba(120, 255, 190, 0.6)",
    backgroundColor: "rgba(40, 140, 100, 0.25)",
  },
  moodMid: {
    borderColor: "rgba(255, 225, 140, 0.6)",
    backgroundColor: "rgba(150, 120, 40, 0.25)",
  },
  moodLow: {
    borderColor: "rgba(255, 140, 140, 0.7)",
    backgroundColor: "rgba(150, 40, 40, 0.3)",
  },
  moodText: {
    color: "#F9F7FF",
    fontSize: 13,
    fontWeight: "500",
  },
  primaryButton: {
    marginTop: 4,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: "#9C6BFF",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#FDFBFF",
    fontSize: 15,
    fontWeight: "600",
  },
  secondaryButton: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(185, 160, 255, 0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "#E2D9FF",
    fontSize: 14,
    fontWeight: "500",
  },
  linkText: {
    marginTop: 10,
    fontSize: 13,
    color: "rgba(201, 186, 255, 0.95)",
    textAlign: "center",
    textDecorationLine: "underline",
  },
  footer: {
    marginTop: 10,
  },
  footerText: {
    fontSize: 11,
    color: "rgba(170, 160, 220, 0.7)",
    textAlign: "center",
  },
});
