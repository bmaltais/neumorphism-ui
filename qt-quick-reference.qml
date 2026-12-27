// Neumorphism UI Standard -- Qt Quick Reference (Qt 6.9+)
// Consumes auto-generated qt-quick-tokens.js (generated from tokens.json via scripts/build.py).
//
// Key principles:
// 1. NEVER use HSV Qt.lighter() / Color.lighter() to derive shadows; use NeuTokens.shiftOklab().
// 2. Use RectangularShadow (Qt 6.9+) for outer dual shadows on rounded rectangles (analytic SDF).
// 3. Interactive soft controls keep a whisper-soft translucent edge (t.borderControl) at rest and a 3px focus ring;
//    High-Contrast mode (t.borderWidth == 2) draws crisp 2px solid borders. Never draw hard outlines on moulded surfaces.
// 4. For true directional inset shadows in a single GPU pass, compile an SDF fragment shader
//    (sdRoundBox) via qt_add_shaders (.qsb) and drive a ShaderEffect.

/*
 * Basic UI Kit (v1.1.0) -- ScrollBar reference.
 * Sunken track well + moulded pill thumb; thumb turns accent orange (t.scrollbarThumbHover)
 * on hover / press. High-Contrast theme uses a solid dark thumb on a flat track.
 * Usage: attach to a Flickable / ListView:
 *   ScrollBar.vertical: NeuScrollBar {}
 * Semantic status colors are available as t.success, t.warning, t.danger, t.info (+ *Soft tints).
 */
// ---- NeuScrollBar (inline component) ----
// ScrollBar {
//     id: neuScroll
//     readonly property var st: NeuTokens.theme(canvas.themeName)
//     policy: ScrollBar.AsNeeded
//     contentItem: Rectangle { ... }   // see the concrete instance below
// }

import QtQuick
import QtQuick.Controls.Basic
import QtQuick.Effects
import "qt-quick-tokens.js" as NeuTokens

Rectangle {
    id: canvas
    property string themeName: "light" // "light" | "dark" | "highContrast"
    readonly property var t: NeuTokens.theme(themeName)

    width: 640
    height: 320
    color: t.surface

    Item {
        id: raisedPanel
        anchors.verticalCenter: parent.verticalCenter; anchors.left: parent.left; anchors.leftMargin: 24
        width: 340
        height: 200
        property bool pressed: false
        property bool staticPanel: true

        RectangularShadow {
            visible: canvas.t.shadowsEnabled && !raisedPanel.pressed
            anchors.fill: face
            radius: NeuTokens.RADIUS.lg
            offset: Qt.vector2d(6, 7)
            blur: 18
            color: canvas.t.lo
            cached: raisedPanel.staticPanel
        }

        RectangularShadow {
            visible: canvas.t.shadowsEnabled && !raisedPanel.pressed
            anchors.fill: face
            radius: NeuTokens.RADIUS.lg
            offset: Qt.vector2d(-6, -6)
            blur: 18
            color: canvas.t.hi
            cached: raisedPanel.staticPanel
        }

        Rectangle {
            id: face
            anchors.fill: parent
            radius: NeuTokens.RADIUS.lg
            border.width: canvas.t.borderWidth
            border.color: raisedPanel.pressed ? canvas.t.borderStrong : canvas.t.borderControl
            gradient: Gradient {
                GradientStop { position: 0.0; color: raisedPanel.pressed ? canvas.t.faceLo : canvas.t.faceHi }
                GradientStop { position: 0.55; color: canvas.t.surface }
                GradientStop { position: 1.0; color: raisedPanel.pressed ? canvas.t.faceHi : canvas.t.faceLo }
            }

            // Top 1px inner specular rim (crucial edge cue in dark mode)
            Rectangle {
                visible: canvas.t.shadowsEnabled && !raisedPanel.pressed
                anchors.top: parent.top
                anchors.left: parent.left
                anchors.right: parent.right
                anchors.margins: 1
                height: 1
                radius: NeuTokens.RADIUS.lg
                color: canvas.t.rim
                opacity: 0.85
            }

            Column {
                anchors.fill: parent
                anchors.margins: 20
                spacing: 14

                Text {
                    text: "DSP Gain Module"
                    color: canvas.t.textPrimary
                    font.pixelSize: 16
                    font.weight: Font.DemiBold
                }

                // Simulated Inset Well (sunken surface + mandatory 3:1 border)
                Rectangle {
                    width: parent.width
                    height: 40
                    radius: NeuTokens.RADIUS.md
                    color: canvas.t.surfaceSunken
                    border.width: canvas.t.borderWidth
                    border.color: canvas.t.borderControl

                    TextInput {
                        id: gainInput
                        anchors.fill: parent
                        anchors.leftMargin: 12
                        anchors.rightMargin: 12
                        verticalAlignment: TextInput.AlignVCenter
                        color: canvas.t.textPrimary
                        text: "+3.5 dB"
                        activeFocusOnTab: true
                    }

                    Rectangle {
                        visible: gainInput.activeFocus
                        anchors.fill: parent
                        anchors.margins: -4
                        radius: NeuTokens.RADIUS.md + 3
                        color: "transparent"
                        border.width: 3
                        border.color: canvas.t.focusRing
                    }
                }

                // Flat High-Contrast Primary CTA (never soft-only)
                Row {
                    spacing: 12
                    Button {
                        id: applyBtn
                        text: "Apply Gain"
                        padding: 10
                        contentItem: Text {
                            text: applyBtn.text
                            color: canvas.t.onAccent
                            font.weight: Font.DemiBold
                            horizontalAlignment: Text.AlignHCenter
                            verticalAlignment: Text.AlignVCenter
                        }
                        background: Rectangle {
                            implicitWidth: 120
                            implicitHeight: 38
                            radius: NeuTokens.RADIUS.md
                            color: canvas.t.accent
                            Rectangle {
                                visible: applyBtn.visualFocus
                                anchors.fill: parent
                                anchors.margins: -4
                                radius: NeuTokens.RADIUS.md + 3
                                color: "transparent"
                                border.width: 3
                                border.color: canvas.t.focusRing
                            }
                        }
                    }
                    Button {
                        text: "Theme: " + canvas.themeName
                        onClicked: canvas.themeName = canvas.themeName === "light" ? "dark" : (canvas.themeName === "dark" ? "highContrast" : "light")
                    }
                }
            }
        }
    }

    // ---- Basic UI Kit: moulded ScrollBar (sunken track + pill thumb, orange hover/active) ----
    ListView {
        id: presetList
        anchors.right: parent.right
        anchors.top: parent.top
        anchors.bottom: parent.bottom
        anchors.margins: 16
        width: 110
        clip: true
        spacing: 6
        model: ["Tape", "Tube", "Plate", "Spring", "Chorus", "Echo", "Room", "Vinyl", "Phaser"]
        delegate: Text { text: modelData; color: canvas.t.textSecondary; font.pixelSize: 12 }

        ScrollBar.vertical: ScrollBar {
            id: neuScrollBar
            policy: ScrollBar.AlwaysOn
            width: canvas.t.scrollbarSize
            background: Rectangle {
                radius: width / 2
                color: canvas.t.scrollbarTrack
                border.width: canvas.t.shadowsEnabled ? 0 : 1
                border.color: canvas.t.borderSubtle
            }
            contentItem: Rectangle {
                implicitWidth: Math.max(4, canvas.t.scrollbarSize - 4)
                radius: width / 2
                color: (neuScrollBar.pressed || neuScrollBar.hovered) ? canvas.t.scrollbarThumbHover : canvas.t.scrollbarThumb
                opacity: neuScrollBar.active ? 1.0 : 0.85
                Behavior on color { ColorAnimation { duration: NeuTokens.MOTION.fast } }
            }
        }
    }
}
