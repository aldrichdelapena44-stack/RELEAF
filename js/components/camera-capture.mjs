/**
 * RELEAF - Browser Camera and Video Recording
 */

import {
    element,
    createIcon
} from "../utils/dom.mjs";

import {
    mediaLibrary
} from "../services/media-runtime.mjs";

import {
    MEDIA_LIMITS
} from "../services/session-media.mjs";

import {
    mediaButton,
    mediaError
} from "./stored-media-view.mjs";

export const MAX_RECORDING_SECONDS = 60;

export function chooseRecordingType(Recorder) {
    const candidates = [
        "video/webm;codecs=vp8,opus",
        "video/webm",
        "video/mp4"
    ];

    if (
        !Recorder ||
        typeof Recorder.isTypeSupported !== "function"
    ) {
        return "";
    }

    return candidates.find(type =>
        Recorder.isTypeSupported(type)
    ) ?? "";
}

export function stopMediaTracks(stream) {
    if (!stream) return;

    for (const track of stream.getTracks()) {
        track.stop();
    }
}

function timestampName(prefix, extension) {
    const stamp = new Date()
        .toISOString()
        .replace(/[:.]/g, "-");

    return `${prefix}-${stamp}.${extension}`;
}

export function createCameraCapture({
    ownerId,
    scope,
    onSaved
}) {
    const panel = element("section", {
        className: "camera-panel"
    });

    const viewfinder = element("div", {
        className: "camera-viewfinder camera-viewfinder--live"
    });

    const placeholder = element("div", {
        className: "camera-placeholder"
    });

    placeholder.append(
        createIcon("ic_camera_white_24.svg"),

        element("h2", {
            text: "Camera is off"
        }),

        element("p", {
            text: "Enable your camera when you are ready to capture."
        })
    );

    const video = element("video", {
        attrs: {
            autoplay: "",
            muted: "",
            playsinline: "",
            "aria-label": "Live camera preview"
        }
    });

    video.muted = true;
    video.hidden = true;

    for (const position of ["tl", "tr", "bl", "br"]) {
        viewfinder.append(
            element("span", {
                className:
                    `camera-corner camera-corner--${position}`,

                attrs: {
                    "aria-hidden": "true"
                }
            })
        );
    }

    viewfinder.append(
        placeholder,
        video
    );

    const status = element("p", {
        className: "camera-control-note",

        attrs: {
            role: "status",
            "aria-live": "polite"
        }
    });

    const controls = element("div", {
        className: "camera-controls"
    });

    const microphone = element("input", {
        attrs: {
            type: "checkbox",
            id: "camera-use-microphone"
        }
    });

    const audioOption = element("label", {
        className: "camera-audio-option",

        attrs: {
            for: "camera-use-microphone"
        }
    });

    audioOption.append(
        microphone,

        element("span", {
            text: "Include microphone audio when recording"
        })
    );

    let stream = null;
    let facing = "environment";
    let generation = 0;
    let busy = false;
    let recording = null;
    let destroyed = false;

    const cameraSupported =
        Boolean(navigator.mediaDevices?.getUserMedia);

    const recordingSupported =
        typeof globalThis.MediaRecorder === "function";

    const enable = mediaButton(
        "Enable Camera",
        () => requestCamera()
    );

    const disable = mediaButton(
        "Turn Off Camera",
        () => shutdown("Camera turned off."),
        "secondary"
    );

    const switchCamera = mediaButton(
        "Switch Camera",
        () => {
            facing = facing === "environment"
                ? "user"
                : "environment";

            requestCamera();
        },
        "secondary"
    );

    const takePhoto = mediaButton(
        "Take Photo",
        () => capturePhoto()
    );

    const startVideo = mediaButton(
        "Start Recording",
        () => beginRecording()
    );

    const stopVideo = mediaButton(
        "Stop and Save",
        () => stopRecording(false)
    );

    const cancelVideo = mediaButton(
        "Cancel Recording",
        () => stopRecording(true),
        "secondary"
    );

    function updateControls() {
        const connected = Boolean(stream);

        enable.disabled =
            !cameraSupported ||
            connected ||
            busy ||
            Boolean(recording);

        disable.disabled =
            !connected && !busy && !recording;

        switchCamera.disabled =
            !connected ||
            busy ||
            Boolean(recording);

        takePhoto.disabled =
            !connected ||
            busy ||
            Boolean(recording);

        startVideo.disabled =
            !connected ||
            busy ||
            Boolean(recording) ||
            !recordingSupported;

        stopVideo.disabled =
            !recording ||
            recording.recorder.state === "inactive";

        cancelVideo.disabled =
            !recording ||
            recording.recorder.state === "inactive";

        microphone.disabled =
            busy || Boolean(recording);

        placeholder.hidden = connected;
        video.hidden = !connected;
    }

    function shutdown(message = "") {
        generation++;

        const active = recording;

        recording = null;

        if (active) {
            active.cancelled = true;

            window.clearTimeout(active.timer);

            if (active.recorder.state !== "inactive") {
                try {
                    active.recorder.stop();
                } catch {
                    // Release all tracks below.
                }
            }

            stopMediaTracks(active.microphone);
        }

        stopMediaTracks(stream);

        stream = null;

        video.pause();
        video.srcObject = null;

        busy = false;

        if (!destroyed) {
            status.textContent = message;
            updateControls();
        }
    }

    async function requestCamera() {
        if (
            !scope.check() ||
            !cameraSupported ||
            destroyed
        ) {
            return;
        }

        shutdown();

        const requestGeneration = generation;

        busy = true;

        status.textContent =
            "Requesting camera permission...";

        updateControls();

        let opened;

        try {
            opened = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: {
                        ideal: facing
                    },

                    width: {
                        ideal: 1280
                    },

                    height: {
                        ideal: 720
                    }
                },

                audio: false
            });

            if (
                destroyed ||
                generation !== requestGeneration ||
                !scope.check()
            ) {
                stopMediaTracks(opened);
                return;
            }

            stream = opened;

            video.srcObject = stream;

            for (const track of stream.getVideoTracks()) {
                track.addEventListener(
                    "ended",
                    () => {
                        if (stream === opened) {
                            shutdown(
                                "The camera stream ended."
                            );
                        }
                    },
                    { once: true }
                );
            }

            await video.play();

            if (
                destroyed ||
                generation !== requestGeneration ||
                !scope.check()
            ) {
                return;
            }

            status.textContent =
                "Camera ready. Choose Take Photo or Start Recording.";

        } catch (cause) {
            stopMediaTracks(opened);

            if (
                !destroyed &&
                generation === requestGeneration
            ) {
                shutdown(mediaError(cause));
            }

        } finally {
            if (
                !destroyed &&
                generation === requestGeneration
            ) {
                busy = false;
                updateControls();
            }
        }
    }

    async function capturePhoto() {
        if (
            !scope.check() ||
            !stream ||
            busy ||
            recording
        ) {
            return;
        }

        if (!video.videoWidth || !video.videoHeight) {
            status.textContent =
                "Wait until the camera preview is ready.";

            return;
        }

        const token = generation;

        busy = true;
        updateControls();

        try {
            const canvas =
                document.createElement("canvas");

            const scale = Math.min(
                1,
                1600 / Math.max(
                    video.videoWidth,
                    video.videoHeight
                )
            );

            canvas.width = Math.max(
                1,
                Math.round(video.videoWidth * scale)
            );

            canvas.height = Math.max(
                1,
                Math.round(video.videoHeight * scale)
            );

            const context = canvas.getContext("2d");

            if (!context) {
                throw new Error(
                    "Photo capture is unavailable in this browser."
                );
            }

            context.drawImage(
                video,
                0,
                0,
                canvas.width,
                canvas.height
            );

            const blob = await new Promise(
                (resolve, reject) => {
                    canvas.toBlob(
                        value => value
                            ? resolve(value)
                            : reject(new Error(
                                "Unable to capture the photo."
                            )),

                        "image/jpeg",
                        0.88
                    );
                }
            );

            if (
                destroyed ||
                generation !== token ||
                !scope.check()
            ) {
                return;
            }

            const record = await mediaLibrary.add(
                ownerId,
                "photo",
                blob,
                {
                    name: timestampName(
                        "RELEAF-photo",
                        "jpg"
                    ),

                    source: "camera"
                }
            );

            if (
                !destroyed &&
                generation === token &&
                scope.check()
            ) {
                onSaved(record);
            }

        } catch (cause) {
            if (!destroyed) {
                status.textContent =
                    mediaError(cause);
            }

        } finally {
            if (
                !destroyed &&
                generation === token
            ) {
                busy = false;
                updateControls();
            }
        }
    }

    async function beginRecording() {
        if (
            !scope.check() ||
            !stream ||
            busy ||
            recording ||
            !recordingSupported
        ) {
            return;
        }

        const token = generation;

        busy = true;

        updateControls();

        let audioStream = null;

        try {
            if (microphone.checked) {
                status.textContent =
                    "Requesting microphone permission...";

                audioStream =
                    await navigator.mediaDevices.getUserMedia({
                        video: false,
                        audio: true
                    });
            }

            if (
                destroyed ||
                generation !== token ||
                !scope.check()
            ) {
                stopMediaTracks(audioStream);
                return;
            }

            const recordingStream = new MediaStream([
                ...stream.getVideoTracks(),

                ...(audioStream?.getAudioTracks() ?? [])
            ]);

            const mimeType = chooseRecordingType(
                MediaRecorder
            );

            const recorder = mimeType

                ? new MediaRecorder(recordingStream, {
                    mimeType,
                    videoBitsPerSecond: 2000000
                })

                : new MediaRecorder(recordingStream);

            const active = {
                recorder,

                microphone: audioStream,

                chunks: [],

                bytes: 0,

                cancelled: false,

                timer: null
            };

            recording = active;

            recorder.ondataavailable = event => {
                if (
                    recording !== active ||
                    active.cancelled ||
                    !event.data?.size
                ) {
                    return;
                }

                active.bytes += event.data.size;

                if (active.bytes > MEDIA_LIMITS.maxFileBytes) {
                    active.cancelled = true;

                    status.textContent =
                        "Recording exceeded the file-size limit and was discarded.";

                    if (recorder.state !== "inactive") {
                        recorder.stop();
                    }

                    return;
                }

                active.chunks.push(event.data);
            };

            recorder.onerror = () => {
                active.cancelled = true;

                status.textContent =
                    "Recording failed and was discarded.";

                if (recorder.state !== "inactive") {
                    recorder.stop();
                }
            };

            recorder.onstop = async () => {
                window.clearTimeout(active.timer);

                stopMediaTracks(
                    active.microphone
                );

                if (
                    recording !== active ||
                    destroyed ||
                    generation !== token
                ) {
                    return;
                }

                recording = null;
                busy = true;

                updateControls();

                try {
                    if (
                        active.cancelled ||
                        !active.chunks.length ||
                        !scope.check()
                    ) {
                        status.textContent =
                            "Recording discarded.";

                        return;
                    }

                    const type =
                        recorder.mimeType ||
                        active.chunks[0].type;

                    const blob = new Blob(
                        active.chunks,
                        { type }
                    );

                    const extension =
                        type.startsWith("video/mp4")
                            ? "mp4"
                            : "webm";

                    const record =
                        await mediaLibrary.add(
                            ownerId,
                            "video",
                            blob,
                            {
                                name: timestampName(
                                    "RELEAF-video",
                                    extension
                                ),

                                source: "camera"
                            }
                        );

                    if (
                        !destroyed &&
                        generation === token &&
                        scope.check()
                    ) {
                        onSaved(record);
                    }

                } catch (cause) {
                    if (!destroyed) {
                        status.textContent =
                            mediaError(cause);
                    }

                } finally {
                    active.chunks.length = 0;

                    if (
                        !destroyed &&
                        generation === token
                    ) {
                        busy = false;
                        updateControls();
                    }
                }
            };

            recorder.start(1000);

            active.timer = window.setTimeout(
                () => {
                    if (recording === active) {
                        stopRecording(false);
                    }
                },

                MAX_RECORDING_SECONDS * 1000
            );

            busy = false;

            status.textContent =
                "Recording. Maximum duration: 60 seconds.";

            updateControls();

        } catch (cause) {
            stopMediaTracks(audioStream);

            if (
                !destroyed &&
                generation === token
            ) {
                recording = null;

                busy = false;

                status.textContent =
                    mediaError(cause);

                updateControls();
            }
        }
    }

    function stopRecording(cancelled) {
        if (!recording) {
            return;
        }

        recording.cancelled =
            recording.cancelled || cancelled;

        window.clearTimeout(
            recording.timer
        );

        status.textContent =
            cancelled
                ? "Discarding recording..."
                : "Saving recording locally...";

        if (
            recording.recorder.state !== "inactive"
        ) {
            recording.recorder.stop();
        }

        updateControls();
    }

    function onVisibility() {
        if (document.hidden) {
            shutdown(
                "Camera stopped because the page became hidden."
            );
        }
    }

    function onPageHide() {
        shutdown("Camera stopped.");
    }

    document.addEventListener(
        "visibilitychange",
        onVisibility
    );

    window.addEventListener(
        "pagehide",
        onPageHide
    );

    controls.append(
        enable,
        disable,
        switchCamera,
        takePhoto,
        startVideo,
        stopVideo,
        cancelVideo
    );

    panel.append(
        viewfinder,
        audioOption,
        controls,
        status
    );

    status.textContent = cameraSupported

        ? recordingSupported

            ? "Camera permission is requested only when you enable it."

            : "Photo capture is supported. Browser video recording is unavailable."

        : "Live camera access is unavailable. Use the local media selection option.";

    updateControls();

    function destroy() {
        if (destroyed) return;

        destroyed = true;

        document.removeEventListener(
            "visibilitychange",
            onVisibility
        );

        window.removeEventListener(
            "pagehide",
            onPageHide
        );

        shutdown();
    }

    return {
        element: panel,
        destroy
    };
}
