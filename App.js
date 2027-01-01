import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { C } from './src/theme';
import { modules } from './src/data/homeData';
import { ProgressProvider } from './src/context/ProgressContext';
import Celebration from './src/components/Celebration';
import HomeScreen from './src/screens/HomeScreen';
import LearnScreen from './src/screens/LearnScreen';
import PracticeScreen from './src/screens/PracticeScreen';
import RoadmapScreen from './src/screens/RoadmapScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import TopicsScreen from './src/screens/TopicsScreen';
import NoteScreen from './src/screens/NoteScreen';
import WorkflowScreen from './src/screens/WorkflowScreen';
import QuizScreen from './src/screens/QuizScreen';
import MockScreen from './src/screens/MockScreen';
import FlashcardsScreen from './src/screens/FlashcardsScreen';
import SqlPlaygroundScreen from './src/screens/SqlPlaygroundScreen';
import AchievementsScreen from './src/screens/AchievementsScreen';
import BookmarksScreen from './src/screens/BookmarksScreen';
import SearchScreen from './src/screens/SearchScreen';
import InterviewBankScreen from './src/screens/InterviewBankScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: C.card, borderTopColor: C.border },
        tabBarActiveTintColor: C.accent,
        tabBarInactiveTintColor: C.sub,
        tabBarLabelStyle: { fontSize: 11 },
        tabBarIcon: ({ color, size, focused }) => {
          const icons = { Home: 'home', Learn: 'book', Practice: 'barbell', Roadmap: 'map', Profile: 'person' };
          const base = icons[route.name];
          return <Ionicons name={focused ? base : `${base}-outline`} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Learn" component={LearnScreen} />
      <Tab.Screen name="Practice" component={PracticeScreen} />
      <Tab.Screen name="Roadmap" component={RoadmapScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <NavigationContainer>
          <StatusBar style="light" />
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: C.bg },
              headerTintColor: '#fff',
              contentStyle: { backgroundColor: C.bg },
            }}
          >
            <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
            <Stack.Screen
              name="Topics"
              component={TopicsScreen}
              options={({ route }) => ({
                title: modules.find((m) => m.id === (route.params?.moduleId ?? 6))?.title || 'Topics',
              })}
            />
            <Stack.Screen
              name="Note"
              component={NoteScreen}
              options={({ route }) => ({ title: route.params.topic.title })}
            />
            <Stack.Screen name="Workflow" component={WorkflowScreen} options={{ title: 'Visual workflow' }} />
            <Stack.Screen name="Quiz" component={QuizScreen} options={{ title: 'Quiz' }} />
            <Stack.Screen name="Mock" component={MockScreen} options={{ title: 'Mock Test' }} />
            <Stack.Screen name="Flashcards" component={FlashcardsScreen} options={{ title: 'Flashcards' }} />
            <Stack.Screen name="SQL" component={SqlPlaygroundScreen} options={{ title: 'SQL Playground' }} />
            <Stack.Screen name="Achievements" component={AchievementsScreen} options={{ title: 'Achievements' }} />
            <Stack.Screen name="Bookmarks" component={BookmarksScreen} options={{ title: 'Bookmarks' }} />
            <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'Search' }} />
            <Stack.Screen name="Interview" component={InterviewBankScreen} options={{ title: 'Interview Bank' }} />
          </Stack.Navigator>
        </NavigationContainer>
        <Celebration />
      </View>
    </ProgressProvider>
  );
}