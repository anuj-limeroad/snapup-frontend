import { getBluetoothStatusOnOff, selectBleDevice, watchSdkEmitter } from '.';
import { AppColors } from '../../utils/AppColors';
import { Spinner } from '../spinner';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { Button, Div, Overlay, Text } from 'react-native-magnus';

export type Connection = { isConnected: boolean; isConnecting: boolean };
type WatchConnectionModalProps = {
  open: boolean;
  connection: Connection;
  setConnection: Dispatch<SetStateAction<Connection>>;
  closeModal: () => void;
  onSuccess: () => void;
};

export function WatchConnectionModal(props: WatchConnectionModalProps) {
  const [loading, setLoading] = useState(true);
  const [bluetoothOn, setBluetoothOn] = useState(false);
  const [bleDevices, setBleDevices] = useState<string[][]>([]);

  useEffect(() => {
    watchSdkEmitter.addListener('bleDevices', setBleDevices);
    watchSdkEmitter.addListener('connectionStatus', props.setConnection);
    const interval = setInterval(() => {
      getBluetoothStatusOnOff().then(setBluetoothOn).catch(console.log);
    }, 300);
    return () => {
      watchSdkEmitter.removeAllListeners('bleDevices');
      watchSdkEmitter.removeAllListeners('connectionStatus');
      if (interval) clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!props.connection.isConnected) return;
    setLoading(false);
    props.closeModal();
    props.onSuccess();
  }, [props.connection.isConnected]);

  const onSelectDevice = async (deviceAddress: string) => {
    try {
      await selectBleDevice(deviceAddress);
      setLoading(false);
    } catch (err: any) { }
  };

  return (
    <Overlay visible={props.open} p={0}>
      <Div pt={20} px={10} justifyContent="center" alignItems="center" mb={60}>
        {bleDevices.map((device, index) => (
          <Button
            key={index}
            h={55}
            w="100%"
            bg={AppColors.white}
            color={AppColors.primary_dark}
            rounded={0}
            roundedBottomRight={6}
            onPress={() => onSelectDevice(device[0])}>
            <Text>
              {device[0]} := {device[1]}
            </Text>
          </Button>
        ))}

        {!bluetoothOn ? <Text>Please turn on the Bluetooth on your phone</Text> : null}
        {bluetoothOn && loading ? <Spinner color={AppColors.primary_dark} /> : null}
      </Div>

      {bluetoothOn ? (
        <Div w="100%" flexDir="row" borderTopColor={AppColors.primary_light} borderTopWidth={1} position="absolute" bottom={0}>
          <Button w="100%" bg={AppColors.primary_light} color={AppColors.white} onPress={props.closeModal} rounded={0} roundedBottom={6}>
            Cancel
          </Button>
        </Div>
      ) : null}
    </Overlay>
  );
}
