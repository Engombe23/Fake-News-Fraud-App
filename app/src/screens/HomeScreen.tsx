import React, { useMemo, useState } from "react"
import { View, Text, StyleSheet, Button, FlatList, TouchableOpacity} from "react-native";
import Quiz from "../components/Quiz";
import { CONTENT_LIBRARY, ContentItem } from "../data/content";
import { WebView } from "react-native-webview";

export default function HomeScreen(){
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const quizQuestions = useMemo(() => selectedContent?.quiz ?? [], [selectedContent]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Learn: Videos and Podcasts</Text>
      {selectedContent ? (
        <View style={styles.playerContainer}>
          <Text style={styles.title}>{selectedContent.title}</Text>
          <View style={styles.webviewWrapper}>
            <WebView source={{ uri: selectedContent.url }} />
          </View>
          <Text style={styles.subtitle}>Quick Quiz</Text>
          <Quiz
            questions={quizQuestions}
            onCompleted={(score, total) => {
              setSelectedContent(null);
              alert(`Score: ${score}/${total}`);
            }}
          />
          <Button title="Back to Library" onPress={() => setSelectedContent(null)} />
        </View>
      ) : (
        <FlatList
          data={CONTENT_LIBRARY}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => setSelectedContent(item)}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardMeta}>{item.type.toUpperCase()}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:16,
  },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
  subtitle: { fontSize: 16, fontWeight: "600", marginTop: 12, marginBottom: 8 },
  card: { padding: 16, borderRadius: 8, backgroundColor: "#f5f5f5", marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: "600" },
  cardMeta: { fontSize: 12, color: "#666", marginTop: 4 },
  playerContainer: { flex: 1 },
  webviewWrapper: { height: 220, borderRadius: 8, overflow: "hidden", marginBottom: 12 },
});