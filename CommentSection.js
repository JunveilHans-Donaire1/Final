import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  SafeAreaView,
} from "react-native";

const CommentSection = ({ onBack }) => {
  const [comments, setComments] = useState([
    { id: "1", user: "Allan", text: "Nice post dae!", avatar: require("./assets/Pic1.jpg") },
    { id: "2", user: "Diether", text: "Agree ko ani!", avatar: require("./assets/Pic2.jpg") },
  ]);

  const [newComment, setNewComment] = useState("");

  const currentUser = { name: "Junveil Hans", avatar: require("./assets/Pic.jpg") };

  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    const comment = {
      id: Date.now().toString(),
      user: currentUser.name,
      text: newComment.trim(),
      avatar: currentUser.avatar,
    };
    setComments([comment, ...comments]);
    setNewComment("");
    Keyboard.dismiss();
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentRow}>
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.commentBox}>
        <Text style={styles.username}>{item.user}</Text>
        <Text style={styles.commentText}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={90}
      >
        <View style={styles.container}>
          {/* ✅ Header with easy Back button */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onBack} style={styles.backButton}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Post & Comments</Text>
          </View>

          {/* ✅ Post Section */}
          <View style={styles.postContainer}>
            <View style={styles.postHeader}>
              <Image source={require("./assets/Pic1.jpg")} style={styles.postAvatar} />
              <Text style={styles.postUsername}>Allan</Text>
            </View>
            <Text style={styles.postCaption}>"A great day to share some memories!"</Text>
            <Image source={require("./assets/Pic1.jpg")} style={styles.postImage} />
          </View>

          {/* ✅ Comments Section */}
          <Text style={styles.commentTitle}>Comments</Text>
          <FlatList
            data={comments}
            renderItem={renderComment}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            inverted
            contentContainerStyle={{ paddingBottom: 20 }}
          />

          {/* ✅ Input Box */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Write a comment..."
              value={newComment}
              onChangeText={setNewComment}
              onSubmitEditing={handleAddComment}
            />
            <TouchableOpacity style={styles.button} onPress={handleAddComment}>
              <Text style={styles.buttonText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CommentSection;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f9f9f9" },
  container: { flex: 1, paddingHorizontal: 16 },

  /* Header */
  header: { flexDirection: "row", alignItems: "center", marginBottom: 12, paddingTop: 4 },
  backButton: {
    padding: 10, // ✅ easy to tap
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  backText: { color: "#007BFF", fontSize: 16, fontWeight: "bold" },
  title: { fontSize: 20, fontWeight: "bold", color: "#333", marginLeft: 10 },

  /* Post */
  postContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  postHeader: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  postAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  postUsername: { fontWeight: "bold", fontSize: 16, color: "#333" },
  postCaption: { fontSize: 14, color: "#444", marginBottom: 8 },
  postImage: { width: "100%", height: 220, borderRadius: 10 },

  /* Comments */
  commentTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8, color: "#333" },
  commentRow: { flexDirection: "row", marginBottom: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  commentBox: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    maxWidth: "75%",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  username: { fontWeight: "bold", marginBottom: 4 },
  commentText: { fontSize: 14, color: "#555" },

  /* Input */
  inputContainer: {
    flexDirection: "row",
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 10,
    paddingBottom: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 8,
  },
  button: {
    backgroundColor: "#007BFF",
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});