import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  DEMO_FACE_SHAPES,
  DEMO_STYLE_RECOMMENDATIONS,
} from "../data/salonData";

function FaceShapeStudio() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);

  const [cameraState, setCameraState] = useState("idle"); // idle | requesting | active | error
  const [errorMsg, setErrorMsg] = useState("");
  const [snapshot, setSnapshot] = useState(null); // data URL stored only in browser memory
  const [sourceType, setSourceType] = useState(""); // camera | upload

  // Demo recommendation state (replaced by MediaPipe in Step 2)
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedShape, setSelectedShape] = useState("oval");
  const [genderFilter, setGenderFilter] = useState("all"); // all | women | men

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraState((prev) =>
      prev === "active" || prev === "requesting" ? "idle" : prev
    );
  }, []);

  const triggerDemoAnalysis = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setAnalyzing(true);
    timerRef.current = setTimeout(() => {
      setAnalyzing(false);
    }, 850);
  }, []);

  // Ensure webcam and timers clean up on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Attach active stream once video element mounts
  useEffect(() => {
    if (cameraState === "active" && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {
        // Rare browsers require explicit user interaction
      });
    }
  }, [cameraState]);

  const recommendations = useMemo(() => {
    const list = DEMO_STYLE_RECOMMENDATIONS[selectedShape] || [];
    if (genderFilter === "all") return list;
    const filtered = list.filter((item) => item.gender === genderFilter);
    return filtered.length > 0 ? filtered : list;
  }, [selectedShape, genderFilter]);

  const startCamera = async () => {
    setErrorMsg("");
    setSnapshot(null);
    setAnalyzing(false);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState("error");
      setErrorMsg(
        "Camera access is not supported in this browser or requires HTTPS / localhost. You can upload a photo instead."
      );
      return;
    }

    setCameraState("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setSourceType("camera");
      setCameraState("active");
    } catch (err) {
      setCameraState("error");
      if (
        err?.name === "NotAllowedError" ||
        err?.name === "PermissionDeniedError"
      ) {
        setErrorMsg(
          "Camera permission was denied. Please allow camera access in your browser address bar, or upload a front-facing photo."
        );
      } else if (
        err?.name === "NotFoundError" ||
        err?.name === "DevicesNotFoundError"
      ) {
        setErrorMsg(
          "No webcam was detected on this device. You can upload a selfie photo below instead."
        );
      } else if (err?.name === "NotReadableError") {
        setErrorMsg(
          "Your camera is already being used by another app (like Zoom or Teams). Close it and try again."
        );
      } else {
        setErrorMsg(
          "Could not start the camera. Please try again or upload a photo."
        );
      }
    }
  };

  const handleCapture = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");

    // Mirror horizontally to match the selfie preview
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    setSnapshot(dataUrl);
    setSourceType("camera");
    stopCamera();
    triggerDemoAnalysis();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please choose a valid image file (JPG, PNG, or WebP).");
      return;
    }
    setErrorMsg("");
    stopCamera();

    const reader = new FileReader();
    reader.onload = () => {
      setSnapshot(reader.result);
      setSourceType("upload");
      setCameraState("idle");
      triggerDemoAnalysis();
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRetake = () => {
    setSnapshot(null);
    setSourceType("");
    setErrorMsg("");
    setAnalyzing(false);
    startCamera();
  };

  const handleClearSnapshot = () => {
    setSnapshot(null);
    setSourceType("");
    setErrorMsg("");
    setAnalyzing(false);
  };

  const handleBookStyle = (service = "Haircut & Coloring", stylist = "Priya Sharma") => {
    const params = new URLSearchParams({ service, stylist });
    const el = document.getElementById("appointment-section");
    if (el) {
      navigate(`?${params.toString()}`, { replace: true });
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(`/contact?${params.toString()}#appointment-section`);
    }
  };

  return (
    <section className="hg-camera-section" id="face-studio">
      <div className="container">
        <div className="row justify-content-center pb-4">
          <div className="col-lg-8 text-center heading-section">
            <span className="subheading">AI Style Lab · Demo Preview</span>
            <h2 className="mb-3">Face-Shape Camera Studio</h2>
            <p className="mb-0">
              Capture or upload a front-facing photo to preview curated demo
              haircut recommendations. Your photo stays{" "}
              <strong>100% private</strong> in your browser — nothing is
              uploaded to our server.
            </p>
          </div>
        </div>

        <div className="hg-camera-card">
          <div className="row align-items-stretch">
            {/* Camera / Snapshot Stage */}
            <div className="col-lg-7 mb-4 mb-lg-0">
              <div className="hg-camera-stage">
                {snapshot ? (
                  <>
                    <img
                      src={snapshot}
                      alt="Captured face preview"
                      className="hg-camera-media"
                    />
                    <div
                      className="hg-face-guide hg-face-guide-captured"
                      aria-hidden="true"
                    />
                    <span className="hg-camera-badge">
                      {analyzing
                        ? "Preparing Demo Matches..."
                        : sourceType === "camera"
                        ? "Snapshot Ready"
                        : "Photo Loaded"}
                    </span>
                  </>
                ) : cameraState === "active" ? (
                  <>
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      autoPlay
                      className="hg-camera-media hg-camera-mirror"
                    />
                    <div className="hg-face-guide" aria-hidden="true" />
                    <span className="hg-camera-badge hg-badge-live">
                      <span className="hg-live-dot" /> Live Camera
                    </span>
                    <p className="hg-guide-hint mb-0">
                      Align your face inside the oval · Good lighting · Look
                      straight
                    </p>
                  </>
                ) : (
                  <div className="hg-camera-placeholder text-center">
                    <div className="hg-camera-icon-ring">
                      <span className="icon-camera" />
                    </div>
                    <h4 className="text-white mb-2">
                      {cameraState === "requesting"
                        ? "Waiting for camera permission..."
                        : "Ready for Your Face Scan"}
                    </h4>
                    <p
                      className="mb-0 small"
                      style={{
                        color: "rgba(255,255,255,0.72)",
                        maxWidth: "340px",
                      }}
                    >
                      Click <strong>Enable Camera</strong> for a live selfie
                      preview, or upload a clear front-facing photo to unlock
                      demo haircut recommendations.
                    </p>
                  </div>
                )}
              </div>

              {errorMsg && (
                <div
                  className="alert alert-warning mt-3 mb-0 py-2 small"
                  role="alert"
                >
                  {errorMsg}
                </div>
              )}

              {/* Controls */}
              <div
                className="d-flex flex-wrap align-items-center mt-3"
                style={{ gap: "10px" }}
              >
                {cameraState === "active" ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary px-4 py-2"
                      onClick={handleCapture}
                    >
                      Capture Photo
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary px-3 py-2"
                      onClick={stopCamera}
                    >
                      Stop Camera
                    </button>
                  </>
                ) : snapshot ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary px-4 py-2"
                      onClick={handleRetake}
                    >
                      Retake with Camera
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-primary px-3 py-2"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Change Photo
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary px-3 py-2"
                      onClick={handleClearSnapshot}
                    >
                      Remove
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary px-4 py-2"
                      onClick={startCamera}
                      disabled={cameraState === "requesting"}
                    >
                      {cameraState === "requesting"
                        ? "Requesting Access..."
                        : "Enable Camera"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-primary px-4 py-2"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Upload Front Photo
                    </button>
                  </>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="d-none"
                  onChange={handleFileUpload}
                />
              </div>
            </div>

            {/* Info / Detection Pipeline Panel */}
            <div className="col-lg-5 d-flex">
              <div className="hg-camera-info w-100 d-flex flex-column justify-content-between">
                <div>
                  <span className="hg-result-badge">Privacy-First Preview</span>
                  <h3 className="hg-camera-info-title">
                    {snapshot
                      ? analyzing
                        ? "Matching Demo Styles..."
                        : "Demo Recommendations Ready"
                      : "How Face-Shape Recognition Works"}
                  </h3>
                  <p
                    className="small mb-3"
                    style={{ color: "rgba(255,255,255,0.8)" }}
                  >
                    {snapshot
                      ? "Your photo is displayed locally. Below are predefined demo style suggestions — switch the demo face shape to preview different looks until MediaPipe AI is connected."
                      : "HairGlow uses browser-side camera access so you can prepare a clean selfie before matching it to the ideal haircut, fade, or beard shape."}
                  </p>

                  <ul className="hg-pipeline-list mb-3">
                    <li className="done">
                      <span>✓</span>
                      <div>
                        <strong>Step 1 — Camera &amp; Photo Input</strong>
                        <small>
                          Live webcam preview, oval guide, mirror capture &amp;
                          upload fallback.
                        </small>
                      </div>
                    </li>
                    <li className={snapshot ? "done" : ""}>
                      <span>{snapshot ? "✓" : "2"}</span>
                      <div>
                        <strong>Step 2 — Demo Style Recommendations</strong>
                        <small>
                          Curated look cards shown right after capture (demo
                          mode).
                        </small>
                      </div>
                    </li>
                    <li className={snapshot ? "ready" : ""}>
                      <span>3</span>
                      <div>
                        <strong>Step 3 — MediaPipe AI Auto-Detect (Next)</strong>
                        <small>
                          Replace demo selector with live 478-point{" "}
                          <code>@mediapipe/tasks-vision</code> detection.
                        </small>
                      </div>
                    </li>
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    className="btn btn-primary btn-block py-2 mb-2"
                    onClick={() => handleBookStyle()}
                  >
                    Book Haircut Consultation →
                  </button>
                  <p
                    className="text-center mb-0"
                    style={{
                      fontSize: "12px",
                      color: "rgba(255,255,255,0.62)",
                    }}
                  >
                    Local-only · Camera turns off automatically on leave
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Predefined Demo Recommendations (shown after capture/upload) */}
          {snapshot && (
            <div className="hg-demo-recs mt-4 pt-4">
              {analyzing ? (
                <div className="text-center py-4">
                  <p className="mb-1 font-weight-bold text-dark">
                    Preparing demo haircut recommendations...
                  </p>
                  <p className="small text-muted mb-0">
                    Local demo mode · MediaPipe auto-detection will plug in next
                  </p>
                </div>
              ) : (
                <>
                  <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center mb-3" style={{ gap: "12px" }}>
                    <div>
                      <span className="hg-demo-pill">Demo Preview Mode</span>
                      <h4 className="mb-1 text-dark font-weight-bold">
                        Recommended Styles for{" "}
                        <span style={{ color: "#9a7440", textTransform: "capitalize" }}>
                          {selectedShape}
                        </span>{" "}
                        Face
                      </h4>
                      <p className="small text-muted mb-0">
                        Predefined demo photos — switch face shape below to test
                        different recommendations before MediaPipe integration.
                      </p>
                    </div>

                    <div className="d-flex flex-wrap align-items-center" style={{ gap: "8px" }}>
                      {["all", "women", "men"].map((g) => (
                        <button
                          key={g}
                          type="button"
                          className={`hg-chip py-1 px-3 ${
                            genderFilter === g ? "active" : ""
                          }`}
                          onClick={() => setGenderFilter(g)}
                        >
                          {g === "all"
                            ? "All"
                            : g === "women"
                            ? "Women"
                            : "Men"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Demo Face Shape Selector */}
                  <div className="hg-chip-row mb-4">
                    {DEMO_FACE_SHAPES.map((shape) => (
                      <button
                        key={shape.id}
                        type="button"
                        className={`hg-chip ${
                          selectedShape === shape.id ? "active" : ""
                        }`}
                        onClick={() => setSelectedShape(shape.id)}
                      >
                        {shape.label} Face
                      </button>
                    ))}
                  </div>

                  <div className="row">
                    {recommendations.map((style) => (
                      <div key={style.id} className="col-md-4 mb-3 mb-md-0 d-flex">
                        <div className="hg-rec-card w-100 d-flex flex-column">
                          <div className="hg-rec-img-wrap">
                            <img
                              src={style.img}
                              alt={style.title}
                              className="hg-rec-img"
                            />
                            <span className="hg-rec-match">{style.match}</span>
                          </div>
                          <div className="hg-rec-body d-flex flex-column justify-content-between flex-fill">
                            <div>
                              <h5 className="mb-1 text-dark font-weight-bold">
                                {style.title}
                              </h5>
                              <p className="small mb-2" style={{ color: "#9a7440", fontWeight: 600 }}>
                                {style.stylist} · {style.duration}
                              </p>
                              <p className="small text-muted mb-3">
                                {style.note}
                              </p>
                            </div>
                            <button
                              type="button"
                              className="btn btn-sm btn-primary btn-block py-2"
                              onClick={() =>
                                handleBookStyle(style.priceHint, style.stylist)
                              }
                            >
                              Book This Style →
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default FaceShapeStudio;
