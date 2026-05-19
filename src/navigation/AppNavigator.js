import React, { useEffect, useState } from "react";
import StackNavigator from "./StackNavigator";
import TabNavigator from "./TabNavigator";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "../context/AuthContext";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";
import Loader from "../screenComponents/Loader";
import Toast from "react-native-toast-message";
import NonAuthStack from "./NonAuthStack";

export default function AppNavigator() {
  const auth = useSelector((state) => state?.userData?.auth)
  const loaderVis = useSelector((state) => state?.tempData?.loader)
  const { isLoggedIn } = useAuth();
  const [initialRoute, setInitialRoute] = useState('StackNavigator');

  // useEffect(() => {
  //   const checkLoginStatus = async () => {
  //     const storedLoginStatus = await AsyncStorage.getItem('isLoggedIn');
  //     if (storedLoginStatus === 'true' || isLoggedIn) {
  //       setInitialRoute('TabNavigator');
  //     }
  //   };
  //   checkLoginStatus();
  // }, [isLoggedIn]);

  return (
    <>
      <NavigationContainer>
        {/* <TabNavigator /> */}
        {auth ? <NonAuthStack /> : <StackNavigator />}
      </NavigationContainer>
      <Toast />
      {loaderVis && <Loader />}
    </>
  );
}