import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Image,
} from "react-native";

import { launchImageLibrary } from "react-native-image-picker";

import { useDispatch, useSelector } from "react-redux";
import { registerSuccess } from "../slices/authSlice";

export default function RegisterScreen({ navigation }) {

  const dispatch = useDispatch();

  const registeredUsers = useSelector(
    state => state.auth.registeredUsers
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [profileImage, setProfileImage] = useState(null);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const emailRegex =
    /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;


  // Image picker
  const pickImage = async () => {

    const result = await launchImageLibrary({
      mediaType: "photo",
      quality: 0.7,
    });

    if (!result.didCancel && result.assets?.length > 0) {
      setProfileImage(result.assets[0].uri);
    }
  };


  // Validation
  const handleValidation = (data, label) => {

    switch (label) {
      case "name":
        setName(data);
        if (!data.trim())
          setNameError("Name is required");
        else
          setNameError("");
        break;

      case "email":
        setEmail(data);
        if (!data.trim())
          setEmailError("Email is required");
        else if (!emailRegex.test(data))
          setEmailError("Invalid email format");
        else
          setEmailError("");
        break;

      case "password":
        setPassword(data);
        if (!data)
          setPasswordError("Password is required");
        else if (!passwordRegex.test(data))
          setPasswordError(
            "Min 8 chars, 1 letter, 1 number, 1 special char"
          );
        else {
          setPasswordError("");
        }
        break;

      case "confirmPassword":
        setConfirmPassword(data);
        if (!data)
          setConfirmPasswordError("Confirm password required");
        else if (data != password)
          setConfirmPasswordError("Passwords do not match");
        else
          setConfirmPasswordError("");
        break;
    }
  };


  // Register
  const handleRegister = () => {

    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert("Error", "All fields required");
      return;
    }

    if (
      nameError ||
      emailError ||
      passwordError ||
      confirmPasswordError
    ) {
      Alert.alert("Error", "Fix validation errors");
      return;
    }

    const exists = registeredUsers.find(
      user => user.email === email
    );

    if (exists) {
      Alert.alert(
        "User exists",
        "Please login"
      );

      navigation.navigate("Login");
      return;
    }


    const userData = {
      id: Date.now(),
      name,
      email,
      password,
      profileImage,
    };

    dispatch(registerSuccess(userData));

    Alert.alert(
      "Success",
      "Registration successful",
      [{
        text: "Go to Login",
        onPress: () => navigation.navigate("Login")
      }]
    );
  };


  const isDisabled =
  !name ||
  !email ||
  !password ||
  !confirmPassword ||
  nameError.length > 0 ||
  emailError.length > 0 ||
  passwordError.length > 0 ||
  confirmPasswordError.length > 0;


  return (

    <View style={styles.container}>
      <Text style={styles.title}>
        REGISTER USER
      </Text>

      {/* Profile Image */}
      <TouchableOpacity
        onPress={pickImage}
        style={styles.imageContainer}
      >
        {profileImage ?
          <Image
            source={{ uri: profileImage }}
            style={styles.image}
          />
          :
          <Text style={{ textAlign: 'center' }}>Select Profile Image</Text>
        }
      </TouchableOpacity>

      {/* Name */}
      <TextInput
        placeholder="Enter User Name"
        placeholderTextColor={"#000"}
        style={styles.input}
        value={name}
        onChangeText={(text) =>
          handleValidation(text, "name")
        }
      />

      {nameError ?
        <Text style={styles.error}>
          {nameError}
        </Text>
        : null}

      {/* Email */}
      <TextInput
        placeholder="Enter Email"
        placeholderTextColor={"#000"}
        style={styles.input}
        value={email}
        onChangeText={(text) =>
          handleValidation(text, "email")
        }
      />

      {emailError ?
        <Text style={styles.error}>
          {emailError}
        </Text>
        : null}

      {/* Password */}
      <TextInput
        placeholder="Enter Password"
        placeholderTextColor={"#000"}
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={(text) =>
          handleValidation(text, "password")
        }
      />

      {passwordError ?
        <Text style={styles.error}>
          {passwordError}
        </Text>
        : null}

      {/* Confirm Password */}
      <TextInput
        placeholder="Confirm Password"
        placeholderTextColor={"#000"}
        secureTextEntry
        style={styles.input}
        value={confirmPassword}
        onChangeText={(text) =>
          handleValidation(text, "confirmPassword")
        }
      />

      {confirmPasswordError ?
        <Text style={styles.error}>
          {confirmPasswordError}
        </Text>
        : null}

      {/* Register Button */}
      <TouchableOpacity
        disabled={isDisabled}
        style={[
          styles.button,
          { opacity: isDisabled ? 0.6 : 1 }
        ]}
        onPress={handleRegister}
      >
        <Text style={styles.buttonText}>
          REGISTER
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          navigation.goBack()
        }
      >
        <Text style={styles.registerText}>
          Back to Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#34eb61"
  },

  title: {
    fontSize: 28,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
    color: "#fff"
  },

  input: {
    borderWidth: 1,
    borderColor: '#34eb61',
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
    marginTop: 10,
    color: '#000'
  },

  button: {
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    backgroundColor: "#349beb"
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold"
  },

  registerText: {
    marginTop: 20,
    textAlign: "center"
  },

  error: {
    color: "red",
    fontSize: 12,
    fontStyle: 'italic',
    fontWeight: 'bold'
  },

  imageContainer: {
    alignSelf: "center",
    marginBottom: 20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center"
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60
  }

});