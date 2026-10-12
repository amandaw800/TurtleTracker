import Ionicons from "@expo/vector-icons/Ionicons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { useRef, useState } from "react";
import { Alert, Linking, Modal, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "@/stylesheets/photoCamera.styles";
import { colors } from "@/theme/theme";

type PhotoCameraProps = {
    visible: boolean;
    onClose: () => void;
    /** Called with the photo's uri once the user says they're happy with it */
    onPhotoTaken: (uri: string) => void;
};

/**
 * Full-screen camera. After taking a photo it shows a preview so the user can retake or keep it,
 * then goes back to the camera so they can take more.
 */
export default function PhotoCamera({ visible, onClose, onPhotoTaken }: PhotoCameraProps) {
    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef<CameraView>(null);
    const [isReady, setIsReady] = useState(false);
    const [previewUri, setPreviewUri] = useState<string | null>(null);
    // How many photos were kept since the camera was opened
    const [keptCount, setKeptCount] = useState(0);

    function close() {
        setPreviewUri(null);
        setIsReady(false);
        setKeptCount(0);
        onClose();
    }

    async function takePicture() {
        if (!cameraRef.current || !isReady) {
            return;
        }

        try {
            const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
            // The camera unmounts while previewing, so it has to get ready again afterwards
            setIsReady(false);
            setPreviewUri(photo.uri);
        } catch {
            Alert.alert("Couldn't take photo", "Please try again.");
        }
    }

    function keepPhoto() {
        if (previewUri) {
            onPhotoTaken(previewUri);
            setKeptCount((count) => count + 1);
        }
        // Back to the camera for another shot
        setPreviewUri(null);
    }

    let content;
    if (!permission) {
        // Permission status is still loading
        content = <View style={styles.centered} />;
    } else if (!permission.granted) {
        content = (
            <View style={styles.centered}>
                <View style={styles.permissionCard}>
                    <Ionicons name="camera" size={36} color={colors.textMuted} />
                    <Text style={styles.permissionTitle}>Camera access needed</Text>
                    <Text style={styles.permissionText}>
                        {permission.canAskAgain
                            ? "Required to take photos."
                            : "Camera access is off. Turn it on in Settings."}
                    </Text>
                    <Pressable
                        style={styles.permissionButton}
                        // Once denied for good, the system won't ask again, so send them to Settings
                        onPress={permission.canAskAgain ? requestPermission : () => Linking.openSettings()}
                    >
                        <Text style={styles.primaryButtonText}>
                            {permission.canAskAgain ? "Allow camera" : "Open Settings"}
                        </Text>
                    </Pressable>
                    <Pressable style={styles.permissionCancel} onPress={close}>
                        <Text style={styles.permissionCancelText}>Not now</Text>
                    </Pressable>
                </View>
            </View>
        );
    } else if (previewUri) {
        // "Are you happy with this photo?" step
        content = (
            <View style={styles.fill}>
                <Image source={{ uri: previewUri }} style={styles.fill} contentFit="contain" />
                <View style={styles.bottomBar}>
                    <Text style={styles.question}>Happy with this photo?</Text>
                    <View style={styles.row}>
                        <Pressable style={styles.secondaryButton} onPress={() => setPreviewUri(null)}>
                            <Text style={styles.secondaryButtonText}>Retake</Text>
                        </Pressable>
                        <Pressable style={[styles.primaryButton, styles.grow]} onPress={keepPhoto}>
                            <Text style={styles.primaryButtonText}>Use photo</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        );
    } else {
        content = (
            <View style={styles.fill}>
                <CameraView
                    ref={cameraRef}
                    style={styles.fill}
                    facing="back"
                    onCameraReady={() => setIsReady(true)}
                />
                <View style={styles.bottomBar}>
                    <View style={styles.row}>
                        <Pressable style={styles.secondaryButton} onPress={close}>
                            <Text style={styles.secondaryButtonText}>{keptCount > 0 ? "Done" : "Cancel"}</Text>
                        </Pressable>
                        <Pressable
                            style={[styles.shutter, !isReady && styles.shutterDisabled]}
                            onPress={takePicture}
                            disabled={!isReady}
                            accessibilityLabel="Take photo"
                        />
                        {/* Same width as the left button, which keeps the shutter centered */}
                        <View style={styles.counter}>
                            {keptCount > 0 && <Text style={styles.counterText}>{keptCount} added</Text>}
                        </View>
                    </View>
                </View>
            </View>
        );
    }

    return (
        // Modal unmounts the camera when hidden, so only one camera preview is ever active
        <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={close}>
            <SafeAreaView style={styles.screen}>{content}</SafeAreaView>
        </Modal>
    );
}
