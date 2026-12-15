
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Service } from '../data/services';

type Props = {
  service: Service;
};

export default function CarteService({ service }: Props) {
  return (
    <Link
      href={{
        pathname: '/services/[id]',
        params: { id: service.id },
      }}
      asChild
    >
      <Pressable style={styles.carte}>
        <View>
          <Text style={styles.nom}>{service.nom}</Text>
          <Text style={styles.lieu}>{service.lieu}</Text>
        </View>

        <Text style={styles.action}>Consulter le détail</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
    elevation: 2,
  },
  nom: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00235C',
  },
  lieu: {
    fontSize: 14,
    color: '#4C5360',
    marginTop: 5,
  },
  action: {
    color: '#003796',
    fontWeight: 'bold',
    marginTop: 12,
  },
});
