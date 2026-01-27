import { FontAwesome5 } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Animated,
    StyleSheet,
    Dimensions,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import tw from "twrnc";

interface LoyaltyCardProps {
    stamps: number;
    totalStamps: number;
    qrValue: string;
    userName: string;
}

const { width } = Dimensions.get("window");
// Card aspect ratio ~1.586 (standard generic card shape)
const CARD_WIDTH = Math.min(width - 48, 360);
const CARD_HEIGHT = CARD_WIDTH / 1.586;

export default function LoyaltyCard({
    stamps,
    totalStamps,
    qrValue,
    userName = "Guest Member",
}: LoyaltyCardProps) {
    const [isFlipped, setIsFlipped] = useState(false);
    const flipAnim = useRef(new Animated.Value(0)).current;

    // Front Interpolation (0 -> 180 deg)
    const frontInterpolate = flipAnim.interpolate({
        inputRange: [0, 180],
        outputRange: ["0deg", "180deg"],
    });

    // Back Interpolation (180 -> 360 deg)
    const backInterpolate = flipAnim.interpolate({
        inputRange: [0, 180],
        outputRange: ["180deg", "360deg"],
    });

    const flipCard = () => {
        if (isFlipped) {
            Animated.spring(flipAnim, {
                toValue: 0,
                friction: 8,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.spring(flipAnim, {
                toValue: 180,
                friction: 8,
                useNativeDriver: true,
            }).start();
        }
        setIsFlipped(!isFlipped);
    };

    const frontAnimatedStyle = {
        transform: [{ rotateY: frontInterpolate }],
    };

    const backAnimatedStyle = {
        transform: [{ rotateY: backInterpolate }],
    };

    return (
        <View style={tw`items-center my-6 z-20`}>
            <TouchableOpacity activeOpacity={1} onPress={flipCard}>
                <View style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}>
                    {/* FRONT FACE */}
                    <Animated.View
                        style={[
                            styles.cardFace,
                            frontAnimatedStyle,
                            tw`bg-[#4E342E] rounded-2xl overflow-hidden shadow-xl`,
                        ]}
                    >
                        {/* Background Texture/Pattern */}
                        <View style={tw`absolute inset-0 z-0`}>
                            <View
                                style={[
                                    tw`absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#5D4037] opacity-40`,
                                ]}
                            />
                            <View
                                style={[
                                    tw`absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-[#3E2723] opacity-30`,
                                ]}
                            />
                        </View>

                        {/* Overlay Icon Watermark */}
                        <View style={tw`absolute inset-0 items-center justify-center opacity-10 z-0`}>
                            <FontAwesome5 name="coffee" size={140} color="white" />
                        </View>

                        <View style={tw`flex-1 p-6 justify-between relative z-10`}>
                            {/* Top Row: Branding */}
                            <View style={tw`flex-row justify-between items-center`}>
                                <View style={tw`flex-row items-center gap-2`}>
                                    <FontAwesome5 name="mug-hot" size={18} color="#D7CCC8" />
                                    <Text style={tw`text-[#EFEBE9] text-base font-bold tracking-wide`}>
                                        STAMPRO
                                    </Text>
                                </View>
                                {/* Removed Wifi Symbol */}
                                {/* Optional: Add a subtle 'Coffee Club' badge or similar if desired */}
                            </View>

                            {/* Removed Chip & "Premium Member" specific banking styling */}

                            {/* Main Content: Stamps */}
                            <View style={tw`items-center justify-center mt-2`}>
                                <View style={tw`flex-row items-end`}>
                                    <Text style={tw`text-white text-6xl font-bold tracking-tighter shadow-sm`}>
                                        {stamps}
                                    </Text>
                                    <Text style={tw`text-[#BCAAA4] text-2xl font-medium mb-3 ml-2`}>
                                        / {totalStamps}
                                    </Text>
                                </View>
                                <Text style={tw`text-[#A1887F] text-xs uppercase tracking-widest mt-1`}>
                                    Stamps Collected
                                </Text>
                            </View>

                            {/* Footer: User Name */}
                            <View style={tw`mt-2`}>
                                <Text
                                    style={tw`text-white text-lg font-medium tracking-wide shadow-sm`}
                                    numberOfLines={1}
                                >
                                    {userName}
                                </Text>
                            </View>
                        </View>
                    </Animated.View>

                    {/* BACK FACE */}
                    <Animated.View
                        style={[
                            styles.cardFace,
                            styles.cardBack,
                            backAnimatedStyle,
                            tw`bg-[#FAFAFA] rounded-2xl items-center justify-center p-6 shadow-xl border border-gray-100`,
                        ]}
                    >
                        {/* Removed Magnetic Strip */}

                        <View style={tw`items-center justify-center flex-1 w-full`}>
                            <View style={tw`p-3 bg-white rounded-xl shadow-sm border border-gray-100`}>
                                <QRCode
                                    value={qrValue}
                                    size={Math.min(CARD_HEIGHT - 90, 160)}
                                    color="#3E2723"
                                    backgroundColor="white"
                                />
                            </View>

                            <View style={tw`mt-5 items-center`}>
                                <Text style={tw`text-[#5D4037] font-bold text-sm uppercase tracking-wider`}>
                                    Member QR Code
                                </Text>
                                <Text style={tw`text-[#8D6E63] text-[10px] mt-1`}>
                                    Scan at register to earn stamps
                                </Text>
                            </View>
                        </View>
                    </Animated.View>
                </View>
            </TouchableOpacity>

            <Text style={tw`text-[#8D6E63] text-xs mt-4 font-medium opacity-80`}>
                Tap card to reveal QR code
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    cardFace: {
        width: "100%",
        height: "100%",
        position: "absolute",
        backfaceVisibility: "hidden",
    },
    cardBack: {
        // Back face styling logic handled by animated interpolation
    },
});
