/* Requires HTTPS, compatible browser, user gesture and BLE Heart Rate Service. */
(function(root){
let device,characteristic;
function decode(view){if(view.byteLength<2)throw Error('Incomplete measurement');const wide=view.getUint8(0)&1;if(wide&&view.byteLength<3)throw Error('Incomplete measurement');return wide?view.getUint16(1,true):view.getUint8(1);}
async function connect(onReading,onDisconnect){if(!navigator.bluetooth)throw Error('Web Bluetooth is unavailable in this browser');device=await navigator.bluetooth.requestDevice({filters:[{services:['heart_rate']}]});device.addEventListener('gattserverdisconnected',()=>onDisconnect?.(),{once:true});try{const server=await device.gatt.connect();const service=await server.getPrimaryService('heart_rate');characteristic=await service.getCharacteristic('heart_rate_measurement');characteristic.addEventListener('characteristicvaluechanged',e=>{try{onReading(decode(e.target.value))}catch(err){}});await characteristic.startNotifications();return device.name||'Heart rate sensor';}catch(e){device.gatt.disconnect();throw e;}}
function disconnect(){if(device?.gatt?.connected)device.gatt.disconnect();}
const api={decode,connect,disconnect};if(typeof module!=='undefined')module.exports=api;else root.CareDevices=api;
})(typeof window!=='undefined'?window:globalThis);
