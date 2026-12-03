import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [noiDung, setNoiDung] = useState('');
  const [ketQua, setKetQua] = useState('Chưa lưu nội dung');

  const luu = () => {
    if (noiDung.trim() !== '') {
      setKetQua('Nội dung đã lưu: ' + noiDung.trim());
    }
  };

  const xoa = () => {
    setNoiDung('');
    setKetQua('Chưa lưu nội dung');
  };

  return (
     <View style={{ padding: 20, marginTop: 50 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        placeholder="Nhập nội dung..."
        value={noiDung}
        onChangeText={setNoiDung}
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />

     <View style={{ marginBottom: 10 }}>
        <Button title="Lưu" onPress={luu} />
      </View>

      <Button title="Xóa" onPress={xoa} />

      <Text style={{ marginTop: 15 }}>{ketQua}</Text>
    </View>
  );
}
