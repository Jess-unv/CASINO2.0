// src/screens/SupportScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Linking,
  ImageBackground
} from 'react-native';

export default function SupportScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const faqItems = [
    {
      question: '¿Cómo deposito dinero?',
      answer: 'Ve a la sección de "Depósitos" y elige tu método de pago preferido.'
    },
    {
      question: '¿Cuánto tarda una transferencia?',
      answer: 'Las transferencias entre usuarios son instantáneas.'
    },
    {
      question: '¿Hay comisiones por transferir?',
      answer: 'No, todas las transferencias entre usuarios son sin comisión.'
    },
    {
      question: '¿Cómo retiro mis ganancias?',
      answer: 'Puedes retirar desde la sección "Retiros" con los métodos disponibles.'
    },
  ];

  const handleSubmit = () => {
    if (!name || !email || !subject || !message) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    Alert.alert(
      'Mensaje Enviado',
      'Hemos recibido tu consulta. Te contactaremos pronto.',
      [{ text: 'OK' }]
    );
    
    // Limpiar formulario
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const contactMethods = [
    {
      method: '📧 Email',
      details: 'soporte@manekicasino.com',
      action: () => Linking.openURL('mailto:soporte@manekicasino.com')
    },
    {
      method: '📞 Teléfono',
      details: '+1-800-MANEKI',
      action: () => Linking.openURL('tel:+1800626354')
    },
    {
      method: '💬 Chat en Vivo',
      details: 'Disponible 24/7',
      action: () => Alert.alert('Chat', 'El chat en vivo se abrirá pronto')
    },
  ];

  return (
    <ImageBackground 
      source={require('../assets/PAC1SINFONDO.png')} 
      style={styles.background}
    >
      <ScrollView style={styles.container}>
        <Text style={styles.title}>🛟 Soporte Técnico</Text>

        {/* Métodos de contacto rápidos */}
        <View style={styles.contactMethods}>
          <Text style={styles.sectionTitle}>Contacto Rápido</Text>
          {contactMethods.map((item, index) => (
            <TouchableOpacity 
              key={index}
              style={styles.contactMethodCard}
              onPress={item.action}
            >
              <Text style={styles.contactMethod}>{item.method}</Text>
              <Text style={styles.contactDetails}>{item.details}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Preguntas frecuentes */}
        <View style={styles.faqSection}>
          <Text style={styles.sectionTitle}>Preguntas Frecuentes</Text>
          {faqItems.map((item, index) => (
            <View key={index} style={styles.faqItem}>
              <Text style={styles.faqQuestion}>❓ {item.question}</Text>
              <Text style={styles.faqAnswer}>💡 {item.answer}</Text>
            </View>
          ))}
        </View>

        {/* Formulario de contacto */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Envíanos un Mensaje</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Tu nombre"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Tu email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Asunto"
            placeholderTextColor="#999"
            value={subject}
            onChangeText={setSubject}
          />
          
          <TextInput
            style={[styles.input, styles.messageInput]}
            placeholder="Describe tu problema o consulta..."
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Enviar Mensaje</Text>
          </TouchableOpacity>
        </View>

        {/* Información de seguridad */}
        <View style={styles.securityInfo}>
          <Text style={styles.securityTitle}>🔒 Seguridad</Text>
          <Text style={styles.securityText}>
            Tu seguridad es nuestra prioridad. Todas las comunicaciones 
            están encriptadas y protegidas.
          </Text>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 15,
  },
  contactMethods: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  contactMethodCard: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#FFD700',
  },
  contactMethod: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  contactDetails: {
    color: 'white',
    fontSize: 14,
  },
  faqSection: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  faqItem: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  faqQuestion: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  faqAnswer: {
    color: 'white',
    fontSize: 13,
    lineHeight: 18,
  },
  formSection: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    color: 'white',
    borderWidth: 1,
    borderColor: '#444',
  },
  messageInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#FFD700',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  securityInfo: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  securityTitle: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  securityText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});