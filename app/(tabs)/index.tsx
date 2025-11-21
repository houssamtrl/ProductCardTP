import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import ProductCard from '../../components/ProductCard';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F7FA' }}>
      <ScrollView contentContainerStyle={{ paddingVertical: 16 }}>
        <ProductCard
          title="Baskets Vintage"
          price="89,99 €"
          description="Chaussures vintage confortables et stylées."
          imageSource={require('../../assets/images/basket.jpg')}
          onBuy={() => console.log('Acheter Baskets')}
        />

        <ProductCard
          title="Sac en Cuir"
          price="149,00 €"
          description="Sac premium fait main, cuir pleine fleur."
          imageSource={require('../../assets/images/sac.jpg')}
          onBuy={() => console.log('Acheter Sac')}
          isActive={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
