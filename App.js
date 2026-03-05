import { View, Text, Image, StyleSheet, TouchableOpacity, Linking } from 'react-native';

export default function App() {
  const usuario = {
    nome: "Vitor Rivas",
    bio: "3º Ano Eng. de Software - FIAP 💻",
    seguidores: "1.2K",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL8-MFzj2w15Pq2EYhI0El1ySP3Mz49MKww&s",
  };

  const abrirLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      
      {/* Avatar */}
      <Image
        source={{ uri: usuario.avatar }}
        style={styles.avatar}
      />

      {/* Nome */}
      <Text style={styles.nome}>{usuario.nome}</Text>

      {/* Bio */}
      <Text style={styles.bio}>{usuario.bio}</Text>

      {/* Stats */}
      <View style={styles.stats}>
        <Text style={styles.stat}>👥 {usuario.seguidores} seguidores</Text>
      </View>

      {/* Card GitHub */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => abrirLink("https://github.com")}
      >
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/733/733553.png" }}
          style={styles.cardIcon}
        />
        <Text style={styles.cardText}>GitHub</Text>
      </TouchableOpacity>

      {/* Card LinkedIn */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => abrirLink("https://linkedin.com")}
      >
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/174/174857.png" }}
          style={styles.cardIcon}
        />
        <Text style={styles.cardText}>LinkedIn</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#1b1b1b',
    paddingHorizontal: 20,
    paddingTop: 80,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#b72621',
    marginBottom: 16,
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },

  bio: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 16,
  },

  stats: {
    backgroundColor: '#0a0a0a',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },

  stat: {
    color: '#fff',
    fontSize: 14,
  },

  card: {
    width: '90%',
    height: 65,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#555',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: 20,
  },

  cardIcon: {
    width: 35,
    height: 35,
    marginRight: 15,
  },

  cardText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});