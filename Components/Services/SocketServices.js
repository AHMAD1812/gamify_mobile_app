import io from 'socket.io-client';
const SOCKET_URL = 'http://163.172.62.21:8008';

class WSService {
  emit(event, data = {}) {
    this.socket.emit(event, data);
  }
  on(event, cb) {
    this.socket.on(event, cb);
  }
  removeListener(listenerName) {
    this.socket.removeListener(listenerName);
  }
}

const socketServices = new WSService();
export default socketServices;
