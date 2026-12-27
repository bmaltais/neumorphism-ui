// Neumorphism UI Standard -- Qt Quick Reference (Qt 6.9+)
// Consumes auto-generated qt-quick-tokens.js (generated from tokens.json via scripts/build.py).
//
// Key principles:
// 1. NEVER use HSV Qt.lighter() / Color.lighter() to derive shadows; use NeuTokens.shiftOklab().
// 2. Use RectangularShadow (Qt 6.9+) for outer dual shadows on rounded rectangles (analytic SDF).
// 3. Raised cards and buttons have no edge line. The soft outline (t.borderControl) is only on wells whose shape is
//    their one cue (fields, sliders, switches, checkboxes, radios). High-Contrast mode (t.borderWidth == 2) has no
//    shadows and draws 2px borders everywhere.
// 3b. Two accents: t.accent is the fill (t.onAccent is the ink on it); t.accentText colours text, icons, focus rings
//     and thin markers. Focus ring: 3px at 3px offset where there is room, 2px on the control's own edge in dense rows.
// 4. For true directional inset shadows in a single GPU pass, compile an SDF fragment shader
//    (sdRoundBox) via qt_add_shaders (.qsb) and drive a ShaderEffect.

/*
 * Basic UI Kit -- ScrollBar and list row reference.
 * Sunken track well + moulded pill thumb; thumb turns the orange accent (t.scrollbarThumbHover)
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

pragma ComponentBehavior: Bound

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
        property bool staticPanel: true

        RectangularShadow {
            visible: canvas.t.shadowsEnabled
            anchors.fill: face
            radius: NeuTokens.RADIUS.lg
            offset: Qt.vector2d(6, 7)
            blur: 18
            color: canvas.t.lo
            cached: raisedPanel.staticPanel
        }

        RectangularShadow {
            visible: canvas.t.shadowsEnabled
            anchors.fill: face
            radius: NeuTokens.RADIUS.lg
            offset: Qt.vector2d(-6, -6)
            blur: 18
            color: canvas.t.hi
            cached: raisedPanel.staticPanel
        }

        // A card: the raised surface, flat, with no edge line. Its controls take the card's surface.
        Rectangle {
            id: face
            anchors.fill: parent
            radius: NeuTokens.RADIUS.lg
            color: canvas.t.surfaceRaised
            border.width: canvas.t.shadowsEnabled ? 0 : canvas.t.borderWidth
            border.color: canvas.t.borderControl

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

                // Inset well: sunken surface + soft outline (below 3:1 by choice; the value text identifies it)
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
                        anchors.margins: -6 // 3px ring at 3px offset
                        radius: NeuTokens.RADIUS.md + 6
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
                                anchors.margins: -6
                                radius: NeuTokens.RADIUS.md + 6
                                color: "transparent"
                                border.width: 3
                                border.color: canvas.t.focusRing
                            }
                        }
                    }
                    // Secondary soft button: raised, in the card's surface colour, no edge line.
                    Button {
                        id: themeBtn
                        text: "Theme: " + canvas.themeName
                        padding: 10
                        onClicked: canvas.themeName = canvas.themeName === "light" ? "dark" : (canvas.themeName === "dark" ? "highContrast" : "light")
                        contentItem: Text {
                            text: themeBtn.text
                            color: canvas.t.textPrimary
                            font.weight: Font.DemiBold
                            horizontalAlignment: Text.AlignHCenter
                            verticalAlignment: Text.AlignVCenter
                        }
                        background: Item {
                            implicitWidth: 120
                            implicitHeight: 38
                            RectangularShadow {
                                visible: canvas.t.shadowsEnabled && !themeBtn.down
                                anchors.fill: parent
                                radius: NeuTokens.RADIUS.md
                                offset: Qt.vector2d(3, 3)
                                blur: 8
                                color: canvas.t.lo
                            }
                            RectangularShadow {
                                visible: canvas.t.shadowsEnabled && !themeBtn.down
                                anchors.fill: parent
                                radius: NeuTokens.RADIUS.md
                                offset: Qt.vector2d(-3, -3)
                                blur: 8
                                color: canvas.t.hi
                            }
                            Rectangle {
                                anchors.fill: parent
                                radius: NeuTokens.RADIUS.md
                                color: themeBtn.down ? canvas.t.surfaceSunken : canvas.t.surfaceRaised
                                border.width: canvas.t.shadowsEnabled ? 0 : canvas.t.borderWidth
                                border.color: canvas.t.borderControl
                            }
                            Rectangle {
                                visible: themeBtn.visualFocus
                                anchors.fill: parent
                                anchors.margins: -6
                                radius: NeuTokens.RADIUS.md + 6
                                color: "transparent"
                                border.width: 3
                                border.color: canvas.t.focusRing
                            }
                        }
                    }
                }
            }
        }
    }

    // ---- Basic UI Kit: list rows and the moulded ScrollBar (sunken track + pill thumb, orange hover/active) ----
    Rectangle {
        id: listCard
        anchors.right: parent.right
        anchors.top: parent.top
        anchors.bottom: parent.bottom
        anchors.margins: 16
        width: 130
        radius: NeuTokens.RADIUS.lg
        color: canvas.t.surfaceRaised
        border.width: canvas.t.shadowsEnabled ? 0 : canvas.t.borderWidth
        border.color: canvas.t.borderControl
    }

    ListView {
        id: presetList
        anchors.fill: listCard
        anchors.margins: 8
        clip: true
        spacing: 4
        activeFocusOnTab: true
        model: ["Tape", "Tube", "Plate", "Spring", "Chorus", "Echo", "Room", "Vinyl", "Phaser", "Rotary"]

        // Pointer and keyboard share one highlight, so it is the current row: sunk, with an accent label.
        // (A true inset shadow needs a shader; the well tone stands in for it here.)
        delegate: Rectangle {
            id: row
            required property string modelData
            required property int index
            readonly property bool current: ListView.isCurrentItem
            readonly property bool focused: current && presetList.activeFocus

            width: presetList.width - canvas.t.scrollbarSize - 4
            height: 28
            radius: NeuTokens.RADIUS.sm
            color: current ? canvas.t.surfaceSunken : "transparent"
            // Dense row: the focus ring is 2px on the row's own edge, never offset.
            border.width: focused ? 2 : (current && !canvas.t.shadowsEnabled ? canvas.t.borderWidth : 0)
            border.color: focused ? canvas.t.focusRing : canvas.t.borderControl

            Text {
                anchors.verticalCenter: parent.verticalCenter
                anchors.left: parent.left
                anchors.leftMargin: 10
                text: row.modelData
                color: row.current ? canvas.t.accentText : canvas.t.textPrimary
                font.pixelSize: 12
                font.weight: row.current ? Font.DemiBold : Font.Normal
            }

            HoverHandler { onHoveredChanged: if (hovered) presetList.currentIndex = row.index }
        }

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
