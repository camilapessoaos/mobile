import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const api = axios.create({
  // IMPORTANTE: Substitua os X pelo seu IP real local.
  // Exemplo: 'http://192.168.X.X:8080' - veja seu endereço de IP e mude para a sua para logar. procure a linha no IP que começa com 192
  baseURL: 'https://backend-5v4v.onrender.com'
});
// CAMILA- COLOQUEI A URL DO BACKEND QUE ESTÁ HOSPEDADO NO RENDER, ASSIM VOCÊS CONSEGUEM TESTAR MESMO SEM ESTAR NA MESMA REDE LOCAL. SE VOCÊS QUISEREM TESTAR LOCALMENTE, É SÓ MUDAR PARA O IP DA SUA MÁQUINA (EX: 'http://192.168.X.X:8080') E LOGAR NORMALMENTE. FIQUE À VONTADE PARA TESTAR DE AMBAS AS FORMAS!

// Note que adicionamos a palavra "async" antes do (config)
api.interceptors.request.use(async (config) => {
  // Substituímos o localStorage pelo AsyncStorage com o await
  const token = await AsyncStorage.getItem('@EduManage:token');
  
  // O NOSSO ESPIÃO:
  console.log("Interceptor da API disparado!");
  console.log("Token encontrado no app?", token ? "SIM! (Injetando...)" : "NÃO! (O token está vazio)");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});
