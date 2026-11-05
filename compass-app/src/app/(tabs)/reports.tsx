import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/context/authContext";
import { useTurtles } from "@/context/turtlesContext";
import { useDemoSimulation } from "@/hooks/useDemoSimulation";
import { styles } from "@/stylesheets/reports.styles";
import { TurtleReport } from "@/types/report";
import { timeAgo } from "@/utils/time";

/** Everyone's submitted reports, newest first, with their photos and notes */
export default function ReportsPage() {
    const { reports } = useTurtles();
    const { userName } = useAuth();
    const { simulateFind } = useDemoSimulation();

    // TEMPORARY hidden demo trigger: tap the title and another volunteer "finds" a turtle
    function triggerDemoFind() {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        simulateFind().catch(() => {});
    }

    return (
        // Only pad the top; the tab bar already handles the bottom
        <SafeAreaView style={styles.screen} edges={["top"]}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.titleRow}>
                    <Text style={styles.title} onPress={triggerDemoFind} suppressHighlighting>
                        Reports
                    </Text>
                    <Text style={styles.count}>{reports.length}</Text>
                </View>

                {reports.length === 0 ? (
                    <Text style={styles.emptyText}>No reports yet</Text>
                ) : (
                    reports.map((report) => (
                        <ReportCard key={report.id} report={report} isMine={report.reporterName === userName} />
                    ))
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

function ReportCard({ report, isMine }: { report: TurtleReport; isMine: boolean }) {
    const who = isMine ? "You" : report.reporterName;
    const hasLocation = report.latitude !== 0 || report.longitude !== 0;

    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={[styles.avatar, isMine && styles.avatarMine]}>
                    <Text style={[styles.avatarText, isMine && styles.avatarTextMine]}>{report.reporterName.charAt(0).toUpperCase()}</Text>
                </View>
                <View style={styles.cardHeaderText}>
                    <Text style={styles.cardTitle}>
                        {who} found {report.turtleName ?? "a turtle"}
                    </Text>
                    <Text style={styles.cardTime}>{timeAgo(report.createdAt)}</Text>
                </View>
            </View>

            {report.photos.length === 1 && (
                <Image source={report.photos[0]} style={styles.photoLarge} contentFit="cover" transition={200} />
            )}
            {report.photos.length > 1 && (
                // Several photos: swipe through them sideways
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.photoRow}>
                    {report.photos.map((photo, index) => (
                        <Image key={index} source={photo} style={styles.photoSmall} contentFit="cover" transition={200} />
                    ))}
                </ScrollView>
            )}

            {report.notes !== "" && <Text style={styles.notes}>{report.notes}</Text>}

            <View style={styles.cardFooter}>
                <Text style={styles.coordinates}>
                    {hasLocation ? `${report.latitude.toFixed(5)}, ${report.longitude.toFixed(5)}` : "No location"}
                </Text>
                {report.photoCredit && <Text style={styles.credit}>{report.photoCredit}</Text>}
            </View>
        </View>
    );
}
