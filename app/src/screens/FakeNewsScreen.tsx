import React, {useMemo, useState} from "react";
import {View, TextInput, Text, StyleSheet, Button, Linking} from "react-native";
import { findRelatedContentByTopic } from "../data/content";

type AnalysisResult = {
  label: "Likely False" | "Possibly Misleading" | "Needs Verification" | "Likely True";
  score: number; // 0-100
  reason: string;
  topic?: string;
};

export default function FakeNewsScreen(){
    const [input, setInput] = useState("");
    const [result, setResult] = useState<AnalysisResult | null>(null);

    const handleCheckFakeNews = async () => {
        const text = input.toLowerCase();
        // Simple rule-based heuristics
        let score = 50;
        let reason = "General assessment based on basic rules.";
        let label: AnalysisResult["label"] = "Needs Verification";
        let topic: AnalysisResult["topic"] | undefined;

        const sensational = /(shocking|you won't believe|miracle|breaking)/i.test(text);
        const allCaps = /\b[A-Z]{4,}\b/.test(input);
        const hasSource = /(reuters|ap news|bbc|who\.int|europa\.eu|nasa\.gov)/i.test(text);
        const callsToShare = /(share this|forward to everyone)/i.test(text);

        if (sensational || callsToShare || allCaps) {
            score += 25;
            reason = "Contains sensational language or social virality cues.";
            label = "Possibly Misleading";
            topic = "fact-checking";
        }
        if (!hasSource) {
            score += 15;
            reason += " Lacks credible source mentions.";
        } else {
            score -= 15;
        }

        score = Math.max(0, Math.min(100, score));
        if (score >= 75) label = "Likely False";
        if (score <= 30) label = "Likely True";

        setResult({ label, score, reason, topic });
    };

    return (
        <View style={styles.container}>
            <TextInput
            style={styles.input}
            placeholder="Enter news text"
            value={input}
            onChangeText={(text) => setInput(text)}
            />
            <Button title="Analyze" onPress={handleCheckFakeNews}/>
            {result && (
              <View style={styles.resultBox}>
                <Text style={styles.resultTitle}>{result.label}</Text>
                <Text style={styles.resultScore}>{`Risk Score: ${result.score}/100`}</Text>
                <Text style={styles.resultReason}>{result.reason}</Text>
                {result.topic && (
                  <Text style={styles.link} onPress={() => {
                    const related = findRelatedContentByTopic(result.topic!);
                    if (related) {
                      Linking.openURL(related.url);
                    }
                  }}>Open related learning content</Text>
                )}
              </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 10 },
  resultBox: { marginTop: 16, padding: 12, backgroundColor: "#f5f5f5", borderRadius: 8 },
  resultTitle: { fontSize: 18, fontWeight: "700", marginBottom: 6 },
  resultScore: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  resultReason: { fontSize: 14, color: "#333" },
  link: { marginTop: 10, color: "#007AFF", fontWeight: "600" },
});