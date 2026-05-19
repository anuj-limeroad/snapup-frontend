import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import Shop from '../screens/Shop';
import Product_categories from '../screens/Product_categories';
import SedentaryReminder from '../screens/SedentaryReminder';
import Notification from '../screens/Notifications'

const Stack = createStackNavigator();

const ShopStack = () => {
  return (
    // <NavigationContainer>
    <Stack.Navigator >
      <Stack.Screen
        name="Product_categories"
        component={Product_categories}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Shop"
        component={Shop}
        options={{headerShown: false}}
      />
      <Stack.Screen
      name='SedentaryReminder'
      component={SedentaryReminder}
      options={{headerShown: false}}/>

    </Stack.Navigator>
  );
};
export default ShopStack;
