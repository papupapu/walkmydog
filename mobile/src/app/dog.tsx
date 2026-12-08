import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { DogProfileCard } from '@/components/ui/DogProfileCard';
import { SettingsSection } from '@/components/ui/SettingsSection';
import { SettingsItem } from '@/components/ui/SettingsItem';
import { useDog } from '@/features/dog/hooks/useDog';

export default function DogScreen() {
  const router = useRouter();
  const { data: dog } = useDog('default');

  const handleEditProfile = () => {
    router.push('/dog/edit');
  };

  return (
    <ScrollView className="flex-1 bg-background-light" contentContainerStyle={styles.container}>
      {/* Dog Profile */}
      <DogProfileCard
        name={dog?.name ?? 'Buddy'}
        breed={dog?.breed ?? 'Golden Retriever'}
        age={dog?.age ?? 3}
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
        />
      </SettingsSection>

      <SettingsSection title="Preferenze">
        <SettingsItem
          title="Unità di misura"
          subtitle="Metrico (km) / Imperiale (mi)"
          icon="speedometer"
          trailing="Metrico"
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
        />
        <SettingsItem
          title="Privacy policy"
          icon="shield-checkmark"
        />
      </SettingsSection>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100, gap: 16 },
});