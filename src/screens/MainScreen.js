import React, { } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './tab_screens/Home';
import { Icon } from '@rneui/themed';
import Settings from './tab_screens/settings';

const Tab = createBottomTabNavigator();

const MainScreen = () => {

    return (
        <Tab.Navigator
            initialRouteName='Home'
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName, type;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                        type = 'ionicon';

                    } else if (route.name === 'History') {
                        iconName = focused ? 'search' : 'search-outline';
                        type = 'ionicon';

                    } else if (route.name === 'Saved') {
                        iconName = focused ? 'heart' : 'heart-outline';
                        type = 'ionicon';

                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'user' : 'user';
                        type = focused ? 'entypo' : 'feather';

                    }

                    // You can return any component that you like here!
                    return <Icon
                        name={iconName}
                        type={type}
                        color={color}
                        size={size}
                    />;
                },
                tabBarActiveTintColor: 'black',
                tabBarInactiveTintColor: 'black',
                headerShown: false,
                tabBarStyle: { backgroundColor: "#fff" }
            })}
        >
            <Tab.Screen name="Home" component={Home} />
            <Tab.Screen name="History" component={Home} />
            <Tab.Screen name="Saved" component={Home} />
            <Tab.Screen name="Profile" component={Settings} />
        </Tab.Navigator >
    )
}

export default MainScreen;