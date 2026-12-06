import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { DogProfileCard } from '@/components/ui/DogProfileCard';
import { SettingsSection } from '@/components/ui/SettingsSection';
import { SettingsItem } from '@/components/ui/SettingsItem';

export default function DogScreen() {
  const router = useRouter();

  const handleEditProfile = () => {
    router.push('/dog/edit');
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={styles.container}>
      {/* Dog Profile */}
      <DogProfileCard
        name="Buddy"
        breed="Golden Retriever"
        age={3}
        onPress={handleEditProfile}
      />

      {/* Settings Sections */}
      <SettingsSection title="Profilo">
        <SettingsItem
          title="Modifica profilo"
          subtitle="Nome, razza, età, foto"
          icon="create"
          onPress={handleEditProfile}
        />
        <SettingsItem
          title="Aggiungi cane"
          subtitle="Gestisci più cani"
          icon="add-circle"
          onPress={() => console.log('Add dog')}
        />
      </SettingsSection>

      <SettingsSection title="Preferenze">
        <SettingsItem
          title="Unità di misura"
          subtitle="Metrico (km) / Imperiale (mi)"
          icon="speedometer"
          trailing="Metrico"
          onPress={() => console.log('Units')}
        />
        <SettingsItem
          title="Notifiche"
          subtitle="Gestisci promemoria e avvisi"
          icon="notifications"
          onPress={() => router.push('/schedule')}
        />
        <SettingsItem
          title="Privacy e dati"
          subtitle="Esporta o elimina i tuoi dati"
          icon="shield"
          onPress={() => console.log('Privacy')}
        />
      </SettingsSection>

      <SettingsSection title="Informazioni">
        <SettingsItem
          title="Versione app"
          subtitle="1.0.0 (beta)"
          icon="information-circle"
        />
        <SettingsItem
          title="Termini e condizioni"
          icon="document-text"
          onPress={() => console.log('Terms')}
        />
        <SettingsItem
          title="Privacy policy"
          icon="shield-checkmark"
          onPress={() => console.log('Privacy policy')}
        />
      </SettingsSection>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100, gap: 16 },
});