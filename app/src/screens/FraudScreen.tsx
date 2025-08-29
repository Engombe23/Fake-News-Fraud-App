import React, { useState } from "react";
import { View, TextInput, Text, StyleSheet, Button, Linking} from "react-native";
import { findRelatedContentByTopic } from "../data/content";

type FraudResult = {
  label: "Confirmed Scam" | "Suspicious" | "Low Risk";
  score: number; // 0-100
  tips: string[];
  topic?: string;
};

export default function FraudScreen(){
    const [input, setInput] = useState("");
    const [result, setResult] = useState<FraudResult | null>(null);

    const handleCheckFraud = async () => {
        const text = input.toLowerCase();
        let score = 40;
        let label: FraudResult["label"] = "Low Risk";
        const tips: string[] = [];
        let topic: FraudResult["topic"] | undefined;

        const urgent = /(urgent|immediately|act now|limited time)/i.test(text);
        const asksForSensitive = /(password|otp|one-time code|credit card|ssn|bank)/i.test(text);
        const weirdSender = /(no-reply@|freegift|prize|lottery)/i.test(text);
        const suspiciousLinks = /(bit\.ly|tinyurl|shorturl)/i.test(text);

        if (urgent) { score += 20; tips.push("Be wary of urgency pressure."); }
        if (asksForSensitive) { score += 30; tips.push("Never share passwords or OTPs."); topic = "phishing"; }
        if (weirdSender) { score += 15; tips.push("Verify sender domain carefully."); }
        if (suspiciousLinks) { score += 15; tips.push("Hover to preview links before clicking."); topic = topic ?? "phishing"; }

        score = Math.max(0, Math.min(100, score));
        if (score >= 75) label = "Confirmed Scam";
        else if (score >= 55) label = "Suspicious";

        setResult({ label, score, tips, topic });
    }

    return (
        <View style={styles.container}>
            <TextInput
            style={styles.input}
            placeholder="Enter credit card details"
            value={input}
            onChangeText={(text) => setInput(text)}
            />
            <Button title="Analyze" onPress={handleCheckFraud}/>
            {result && (
              <View style={styles.resultBox}>
                <Text style={styles.resultTitle}>{result.label}</Text>
                <Text style={styles.resultScore}>{`Risk Score: ${result.score}/100`}</Text>
                {result.tips.map((tip, idx) => (
                  <Text key={idx} style={styles.tip}>• {tip}</Text>
                ))}
                <Text style={styles.resourcesTitle}>Resources</Text>
                <Text style={styles.link} onPress={() => Linking.openURL('https://reportfraud.ftc.gov/')}>Report fraud (FTC)</Text>
                <Text style={styles.link} onPress={() => Linking.openURL('https://www.actionfraud.police.uk/')}>Action Fraud (UK)</Text>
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
    resultScore: { fontSize: 16, fontWeight: "600", marginBottom: 6 },
    tip: { fontSize: 14, color: "#333" },
    resourcesTitle: { marginTop: 12, fontSize: 16, fontWeight: "600" },
    link: { marginTop: 6, color: "#007AFF", fontWeight: "600" },
  });