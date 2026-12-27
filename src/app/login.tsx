import { useContext, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { signIn, signUp } = useContext(AuthContext);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<boolean>(false);

  const onSignIn = async () => {
    setBusy(true);

    const result = await signIn(email, password);

    setError(result);
    setBusy(false);

    if (result === null) {
      console.log("Succesvol ingelogd!");
    } else {
      console.log("Login mislukt:", result);
    }
  };

  const onSignUp = async () => {
    setBusy(true);
    setError(await signUp(email, password));
    setBusy(false);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholderTextColor="#A1A1AA"
        style={styles.input}
        placeholder="email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        placeholderTextColor="#A1A1AA"
        style={styles.input}
        placeholder="Wachtwoord (minstens 6 tekens)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button color="#ff2335" title="Inloggen" onPress={onSignIn} disabled={busy} />
      <Button color="#ff2335" title="Registreren" onPress={onSignUp} disabled={busy} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    gap: 14,
    backgroundColor: "#141416",
  },
  input: {
    backgroundColor: "#303034",
    color: "#F5F5F7",
    fontSize: 16,
    paddingHorizontal: 16,
    minHeight: 52,
    borderRadius: 12,
  },
  error: { fontSize: 16, lineHeight: 23, color: "#ff6875" },
});

export default Login;
