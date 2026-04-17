import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { BigActionButton } from '../components/BigActionButton';
import { SectionCard } from '../components/SectionCard';
import { useAppStore } from '../hooks/useAppStore';
import { Product, ProductDraft } from '../types/models';
import { formatCurrency } from '../utils/format';

const emptyDraft: ProductDraft = {
  name: '',
  price: '',
  note: '',
};

export function ProductsScreen() {
  const { state, upsertProduct, deleteProduct } = useAppStore();
  const [editorOpen, setEditorOpen] = useState(false);
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft);

  function openNewProduct() {
    setDraft(emptyDraft);
    setEditorOpen(true);
  }

  function openEditProduct(product: Product) {
    setDraft({
      id: product.id,
      name: product.name,
      price: String(product.price),
      imageUri: product.imageUri,
      note: product.note,
    });
    setEditorOpen(true);
  }

  async function pickImage(fromCamera: boolean) {
    const permission = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permiso requerido', 'Hace falta permiso para usar la cámara o la galería.');
      return;
    }

    const result = fromCamera
      ? await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          quality: 0.6,
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
        })
      : await ImagePicker.launchImageLibraryAsync({
          allowsEditing: true,
          quality: 0.6,
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
        });

    if (!result.canceled) {
      setDraft((current) => ({
        ...current,
        imageUri: result.assets[0]?.uri,
      }));
    }
  }

  function saveProduct() {
    const price = Number(draft.price);

    if (!draft.name.trim()) {
      Alert.alert('Nombre pendiente', 'Escriba el nombre del producto.');
      return;
    }

    if (Number.isNaN(price) || price <= 0) {
      Alert.alert('Precio pendiente', 'Escriba un costo válido.');
      return;
    }

    upsertProduct(draft);
    setEditorOpen(false);
    setDraft(emptyDraft);
  }

  function confirmDelete(productId: string) {
    Alert.alert('Eliminar producto', 'Este producto dejará de aparecer en la libreta de ventas.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => deleteProduct(productId),
      },
    ]);
  }

  return (
    <>
      <SectionCard title="Productos de la tienda" subtitle="Con foto, costo y nombre grande para identificarlos rápido">
        <BigActionButton label="Agregar producto" onPress={openNewProduct} />
        {state.products.map((product) => (
          <View key={product.id} style={styles.productCard}>
            {product.imageUri ? (
              <Image source={{ uri: product.imageUri }} style={styles.productImage} />
            ) : (
              <View style={[styles.productImage, styles.productImagePlaceholder]}>
                <Text style={styles.placeholderText}>Sin foto</Text>
              </View>
            )}
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>{formatCurrency(product.price)}</Text>
              {product.note ? <Text style={styles.productNote}>{product.note}</Text> : null}
            </View>
            <View style={styles.productActions}>
              <Pressable onPress={() => openEditProduct(product)} style={styles.smallButton}>
                <Text style={styles.smallButtonText}>Editar</Text>
              </Pressable>
              <Pressable onPress={() => confirmDelete(product.id)} style={[styles.smallButton, styles.deleteButton]}>
                <Text style={styles.smallButtonText}>Quitar</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </SectionCard>

      <Modal animationType="slide" visible={editorOpen} onRequestClose={() => setEditorOpen(false)}>
        <ScrollView contentContainerStyle={styles.modalScreen}>
          <Text style={styles.modalTitle}>{draft.id ? 'Editar producto' : 'Nuevo producto'}</Text>
          <Text style={styles.fieldLabel}>Nombre</Text>
          <TextInput
            placeholder="Ejemplo: Galletas"
            placeholderTextColor="#9f8a74"
            style={styles.input}
            value={draft.name}
            onChangeText={(value) => setDraft((current) => ({ ...current, name: value }))}
          />

          <Text style={styles.fieldLabel}>Costo</Text>
          <TextInput
            placeholder="0.00"
            placeholderTextColor="#9f8a74"
            style={styles.input}
            keyboardType="decimal-pad"
            value={draft.price}
            onChangeText={(value) => setDraft((current) => ({ ...current, price: value }))}
          />

          <Text style={styles.fieldLabel}>Nota</Text>
          <TextInput
            placeholder="Algo que ayude a reconocerlo"
            placeholderTextColor="#9f8a74"
            multiline
            style={[styles.input, styles.textArea]}
            value={draft.note}
            onChangeText={(value) => setDraft((current) => ({ ...current, note: value }))}
          />

          <Text style={styles.fieldLabel}>Foto</Text>
          {draft.imageUri ? <Image source={{ uri: draft.imageUri }} style={styles.previewImage} /> : null}
          <BigActionButton label="Tomar foto" tone="secondary" onPress={() => pickImage(true)} />
          <BigActionButton label="Elegir imagen" tone="secondary" onPress={() => pickImage(false)} />

          <BigActionButton label="Guardar producto" onPress={saveProduct} />
          <BigActionButton label="Cancelar" tone="secondary" onPress={() => setEditorOpen(false)} />
        </ScrollView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  productCard: {
    backgroundColor: '#f7ecdb',
    borderRadius: 22,
    padding: 14,
    marginBottom: 12,
  },
  productImage: {
    width: '100%',
    height: 180,
    borderRadius: 18,
    backgroundColor: '#eadbc2',
    marginBottom: 12,
  },
  productImagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#7b6248',
  },
  productInfo: {
    marginBottom: 12,
  },
  productName: {
    fontSize: 25,
    fontWeight: '900',
    color: '#3d291c',
  },
  productPrice: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: '800',
    color: '#b15530',
  },
  productNote: {
    marginTop: 4,
    fontSize: 17,
    color: '#7b6248',
  },
  productActions: {
    flexDirection: 'row',
  },
  smallButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: '#c86b3c',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  deleteButton: {
    backgroundColor: '#aa4a42',
    marginRight: 0,
  },
  smallButtonText: {
    fontSize: 19,
    fontWeight: '800',
    color: '#fffdf9',
  },
  modalScreen: {
    padding: 18,
    backgroundColor: '#f8f1e6',
  },
  modalTitle: {
    fontSize: 30,
    fontWeight: '900',
    color: '#3d291c',
    marginBottom: 18,
    marginTop: 42,
  },
  fieldLabel: {
    fontSize: 20,
    fontWeight: '800',
    color: '#684f39',
    marginBottom: 8,
  },
  input: {
    minHeight: 60,
    borderRadius: 18,
    backgroundColor: '#fffaf2',
    borderWidth: 1,
    borderColor: '#decfb4',
    fontSize: 22,
    color: '#3d291c',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: 16,
  },
  previewImage: {
    width: '100%',
    height: 220,
    borderRadius: 18,
    marginBottom: 14,
  },
});