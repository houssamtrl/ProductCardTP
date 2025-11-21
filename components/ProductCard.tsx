import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  title: string;
  price: string;
  description: string;
  imageSource: any;
  onBuy: () => void;
  isActive?: boolean;
};

export default function ProductCard({
  title,
  price,
  description,
  imageSource,
  onBuy,
  isActive = true,
}: Props) {
  return (
    <View style={styles.card}>
      <Image source={imageSource} style={styles.image} resizeMode="cover" />

      <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>

      <Text style={styles.description}>{description}</Text>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={onBuy}
          activeOpacity={0.8}
          style={[
            styles.button,
            isActive ? styles.buttonActive : styles.buttonDisabled,
          ]}
        >
          <Text style={styles.buttonText}>
            {isActive ? 'Acheter maintenant' : 'Indisponible'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
    paddingBottom: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    maxWidth: 420,
    alignSelf: 'center',
  },
  image: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    flexShrink: 1,
    marginRight: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0A84FF',
  },
  description: {
    color: '#444',
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    alignItems: 'center',
  },
  button: {
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
    minWidth: 180,
  },
  buttonActive: {
    backgroundColor: '#0A84FF',
  },
  buttonDisabled: {
    backgroundColor: '#B0B0B0',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 16,
  },
});
