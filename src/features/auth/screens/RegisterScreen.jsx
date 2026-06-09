import {
  View,
  Text,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { COLORS, SPACING, FONT_SIZE } from "../../../shared/constants/theme";
import Input from "../../../shared/components/Input.jsx";
import Button from "../../../shared/components/Button.jsx";
import {useAuth} from "../hooks/useAuth.js"
import kinalSportsLogo from "../../../../assets/kinal_sports.png";
const RegisterScreen = ({ navigation }) => {
  const{handleRegister, loading} =useAuth()
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      emailOrUsername: "",
      password: "",
    },
  });
  const onSubmit = async (data) => {
    try {
      await handleRegister(data)
      Alert.alert("Registro exitoso",
        "Tu cuenta ha sido creada, ahora puedes iniciar sesión"
        [{text: "OK", onPress: () => navigation.navigate("Login")}]
      )
    } catch (error) {
      console.error(error)
      const message = error.response?.data?.message ||"Error al registrarse"
      Alert.alert("Error", message)
    }
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image
            source={kinalSportsLogo}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View>
          <Controller
            control={control}
            rules={{ required: "Email requrido" }}
            render={({ field: { onChange, value } }) => (
              <Input
                label="Email"
                placeholder="JuanPerez@ejemplo.com"
                onChangeText={onChange}
                value={value}
                autoCapitalize="none"
                error={errors.email?.message}
              />
            )}
            name="email"
          />
          <Controller
            control={control}
            rules={{ required: "Nombre requrido" }}
            render={({ field: { onChange, value } }) => (
              <Input
                label="Nombre"
                placeholder="Juan"
                onChangeText={onChange}
                value={value}
                autoCapitalize="none"
                error={errors.name?.message}
              />
            )}
            name="name"
          />
          <Controller
            control={control}
            rules={{ required: "Apellido requrido" }}
            render={({ field: { onChange, value } }) => (
              <Input
                label="Apellido"
                placeholder="Perez"
                onChangeText={onChange}
                value={value}
                autoCapitalize="none"
                error={errors.lastname?.message}
              />
            )}
            name="lastname"
          />
          <Controller
            control={control}
            rules={{ required: "Teléfono requrido" }}
            render={({ field: { onChange, value } }) => (
              <Input
                label="Teléfono"
                placeholder="12345678"
                onChangeText={onChange}
                value={value}
                autoCapitalize="none"
                error={errors.phone?.message}
              />
            )}
            name="phone"
          />
          <Controller
            control={control}
            rules={{ required: "Usuario requrido" }}
            render={({ field: { onChange, value } }) => (
              <Input
                label="Usuario"
                placeholder="JuanPerez"
                onChangeText={onChange}
                value={value}
                autoCapitalize="none"
                error={errors.username?.message}
              />
            )}
            name="username"
          />
          <Controller
            control={control}
            rules={{ required: "Contraseña requerida" }}
            render={({ field: { onChange, value } }) => (
              <Input
                label="Contraseña"
                placeholder="*******"
                secureTextEntry
                onChangeText={onChange}
                value={value}
                autoCapitalize="none"
                error={errors.password?.message}
              />
            )}
            name="password"
          />
          <Button
            title="Iniciar Sesión"
            onPress={handleSubmit(onSubmit)}
            style={styles.button}
          />
          <View style={styles.footer}>
            <Text style={styles.footerText}>Ya tienes Cuenta? </Text>
            <Text
              style={styles.link}
              onPress={() => navigation.navigate("Login")}
            >
              Inicia Sesión
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: SPACING.xl,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: SPACING.xxl,
  },
  logo: {
    height: 80,
    width: 200,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZE.lg,
    color: COLORS.secondary,
    marginTop: SPACING.sm,
  },
  form: {
    width: "100%",
  },
  button: {
    marginTop: SPACING.lg,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: SPACING.xl,
  },
  footerText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
  },
  link: {
    fontSize: FONT_SIZE.md,
    color: COLORS.primary,
    fontWeight: "700",
  },
});

export default RegisterScreen;
