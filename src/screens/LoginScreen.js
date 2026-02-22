import React, { useState, useMemo } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";

import { useDispatch, useSelector } from "react-redux";
import { loginSuccess } from "../slices/authSlice";


export default function LoginScreen({ navigation }) {

  const dispatch = useDispatch();

  const registeredUsers = useSelector(
    state => state.auth.registeredUsers
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");


  const emailRegex =
    /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


  // Validation function
  const validateField = (value, field) => {

    switch (field) {

      case "email":
        setEmail(value);
        if (!value.trim())
          setEmailError("Email is required");
        else if (!emailRegex.test(value))
          setEmailError("Invalid email format");
        else
          setEmailError("");
        break;


      case "password":
        setPassword(value);
        if (!value)
          setPasswordError("Password is required");
        else
          setPasswordError("");
        break;
    }
  };


  // Button disabled state
  const isDisabled = useMemo(() => {

    return (
      !email ||
      !password ||
      emailError.length !=0 ||
      passwordError !=0
    );

  }, [email, password, emailError, passwordError]);


  // Login handler
  const handleLogin = () => {

    if (isDisabled) {

      Alert.alert(
        "Error",
        "Please fix validation errors"
      );

      return;
    }


    const user = registeredUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase()
    );


    if (!user) {

      Alert.alert(
        "User not found",
        "Please register first"
      );

      return;
    }


    if (user.password !== password) {

      Alert.alert(
        "Invalid credentials",
        "Incorrect password"
      );

      return;
    }


    dispatch(loginSuccess(user));

    Alert.alert(
      "Success",
      `Welcome ${user.name}`
    );
  };


  return (

    <View style={styles.container}>
      <Text style={styles.title}>
        MY EXPENSE
      </Text>


      {/* Email */}

      <View style={styles.fieldContainer}>

        <TextInput
          placeholder="Enter Email"
          placeholderTextColor={"#000"}
          style={styles.input}
          value={email}
          onChangeText={(text) =>
            validateField(text, "email")
          }
          autoCapitalize="none"
          keyboardType="email-address"
        />

        {emailError ?
          <Text style={styles.error}>
            {emailError}
          </Text>
          : null}

      </View>


      {/* Password */}

      <View style={styles.fieldContainer}>

        <TextInput
          placeholder="Enter Password"
          placeholderTextColor={"#000"}
          style={styles.input}
          value={password}
          onChangeText={(text) =>
            validateField(text, "password")
          }
          secureTextEntry
        />

        {passwordError ?
          <Text style={styles.error}>
            {passwordError}
          </Text>
          : null}

      </View>


      {/* Login Button */}

      <TouchableOpacity
        disabled={isDisabled}
        style={[
          styles.button,
          { opacity: isDisabled ? 0.6 : 1 }
        ]}
        onPress={handleLogin}
      >

        <Text style={styles.buttonText}>
          LOGIN
        </Text>

      </TouchableOpacity>


      {/* Register Link */}

      <TouchableOpacity
        onPress={() =>
          navigation.navigate("Register")
        }
      >

        <Text style={styles.registerText}>

          Don't have an account?
          <Text style={styles.linkText}>
            {" "}Register
          </Text>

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
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
    color: "#fff"
  },

  fieldContainer: {
    marginBottom: 15
  },

  input: {
    borderWidth: 1,
    borderColor: '#34eb61',
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
    color: '#000'
  },

  error: {
    fontSize: 13,
    color: "red",
    marginTop: 4,
    marginLeft: 2,
    color: "red",
    fontStyle: 'italic',
    fontWeight: 'bold'
  },

  button: {
    backgroundColor: "#349beb",
    padding: 15,
    borderRadius: 8
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold"
  },

  registerText: {
    marginTop: 20,
    textAlign: "center",
    fontWeight: "600"
  },

  linkText: {
    color: "#3434eb",
    fontSize: 15
  }

});