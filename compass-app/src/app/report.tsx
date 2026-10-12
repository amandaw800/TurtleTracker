import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import { usePreventRemove } from "expo-router/react-navigation";
import { useEffect, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PhotoCamera from "@/components/photoCamera";
import { useTurtles } from "@/context/turtlesContext";
import { Coordinate } from "@/utils/distance";
import { getCurrentLocation } from "@/utils/getLocation";
import { styles } from "@/stylesheets/report.styles";
import { colors } from "@/theme/theme";

export default function ReportPage() {
    // Passed in from the compass when tracking (route params are always strings).
    // Missing when reporting a turtle you came across without tracking one.
    const params = useLocalSearchParams<{ latitude?: string; longitude?: string; turtleId?: string }>();
    const { removeTurtle } = useTurtles();

    // Untracked reports use where the phone is right now
    const [currentLocation, setCurrentLocation] = useState<Coordinate | null>(null);
    const [locationFailed, setLocationFailed] = useState(false);
    const isTracked = params.latitude !== undefined && params.longitude !== undefined;

    useEffect(() => {
        if (isTracked) {
            return;
        }

        getCurrentLocation()
            .then((loc) => setCurrentLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude }))
            .catch(() => setLocationFailed(true));
    }, [isTracked]);

    const turtleLocation: Coordinate | null = isTracked
        ? { latitude: Number(params.latitude), longitude: Number(params.longitude) }
        : currentLocation;

    const [photos, setPhotos] = useState<string[]>([]);
    const [notes, setNotes] = useState("");
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const navigation = useNavigation();

    const hasNotes = notes.trim() !== "";
    const hasContent = photos.length > 0 || hasNotes;

    // Ask before leaving (back button, swipe, Android back) if they'd lose photos or notes
    usePreventRemove(hasContent && !isSubmitted, ({ data }) => {
        Alert.alert("Discard this report?", "Your photos and notes will be lost.", [
            { text: "Keep editing", style: "cancel" },
            { text: "Discard", style: "destructive", onPress: () => navigation.dispatch(data.action) },
        ]);
    });

    // Leave only after isSubmitted has re-rendered, so the discard check above is already off
    useEffect(() => {
        if (isSubmitted) {
            router.back();
        }
    }, [isSubmitted]);

    function addPhotos(uris: string[]) {
        // Skip any photo that's already been added
        setPhotos((current) => [...current, ...uris.filter((uri) => !current.includes(uri))]);
    }

    function removePhoto(uri: string) {
        setPhotos((current) => current.filter((photo) => photo !== uri));
    }

    async function uploadFromLibrary() {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsMultipleSelection: true,
            quality: 0.8,
        });

        if (!result.canceled) {
            addPhotos(result.assets.map((asset) => asset.uri));
        }
    }

    function submitReport() {
        // TODO: send { turtleId, turtleLocation, photos, notes } to the backend,
        // and have the backend send everyone a "<name> found a turtle!" notification
        if (params.turtleId) {
            // Found, so take it off the list of turtles to track
            removeTurtle(params.turtleId);
        }

        Alert.alert("Report submitted", undefined, [
            { text: "Done", onPress: () => setIsSubmitted(true) },
        ]);
    }

    // Needs at least a photo or a note (e.g. if their camera doesn't work)
    const canSubmit = hasContent;

    return (
        <SafeAreaView style={styles.screen} edges={["bottom"]}>
            <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                    <View style={styles.locationRow}>
                        <Text style={styles.sectionTitle}>{isTracked ? "Turtle location" : "Your location"}</Text>
                        <Text style={styles.location}>
                            {turtleLocation
                                ? `${turtleLocation.latitude.toFixed(5)}, ${turtleLocation.longitude.toFixed(5)}`
                                : locationFailed
                                    ? "Unavailable"
                                    : "Locating..."}
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Photos</Text>
                            <Text style={styles.sectionCount}>{String(photos.length).padStart(2, "0")}</Text>
                        </View>

                        {photos.length > 0 && (
                            <View style={styles.photoGrid}>
                                {photos.map((uri) => (
                                    <View key={uri} style={styles.photoWrapper}>
                                        <Image source={{ uri }} style={styles.photo} contentFit="cover" />
                                        <Pressable
                                            style={styles.removeButton}
                                            onPress={() => removePhoto(uri)}
                                            hitSlop={8}
                                            accessibilityLabel="Remove photo"
                                        >
                                            <Ionicons name="close" size={16} color={colors.text} />
                                        </Pressable>
                                    </View>
                                ))}
                            </View>
                        )}

                        <View style={styles.photoButtons}>
                            <Pressable
                                style={({ pressed }) => [styles.photoButton, pressed && styles.photoButtonPressed]}
                                onPress={() => setIsCameraOpen(true)}
                            >
                                <Ionicons name="camera" size={18} color={colors.text} />
                                <Text style={styles.photoButtonText}>Take photo</Text>
                            </Pressable>
                            <Pressable
                                style={({ pressed }) => [styles.photoButton, pressed && styles.photoButtonPressed]}
                                onPress={uploadFromLibrary}
                            >
                                <Ionicons name="images" size={18} color={colors.text} />
                                <Text style={styles.photoButtonText}>Upload</Text>
                            </Pressable>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Notes</Text>
                        </View>
                        <TextInput
                            style={styles.notesInput}
                            value={notes}
                            onChangeText={setNotes}
                            multiline
                            selectionColor={colors.accent}
                        />
                    </View>

                    <Pressable
                        style={({ pressed }) => [
                            styles.submitButton,
                            !canSubmit && styles.submitDisabled,
                            pressed && canSubmit && styles.submitPressed,
                        ]}
                        onPress={submitReport}
                        disabled={!canSubmit}
                    >
                        <Text style={[styles.submitText, !canSubmit && styles.submitTextDisabled]}>Submit report</Text>
                    </Pressable>
                    {!canSubmit && <Text style={styles.hint}>Photo or note required</Text>}
                </ScrollView>
            </KeyboardAvoidingView>

            <PhotoCamera
                visible={isCameraOpen}
                onClose={() => setIsCameraOpen(false)}
                onPhotoTaken={(uri) => addPhotos([uri])}
            />
        </SafeAreaView>
    );
}
