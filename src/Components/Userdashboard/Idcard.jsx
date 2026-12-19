
import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";

import user from "../../Images/user.png";
import logo from "../../Images/academy.png";
import sign from "../../Images/dipansign.png";

import frontBg from "../../Images/idcard1.png";
import backBg from "../../Images/idcard2.png";

const Idcard = () => {
  const [userPhoto, setUserPhoto] = useState(null);

  const downloadRef = useRef(null);

  const name = sessionStorage.getItem("username") || "User Name";
  const useremail = sessionStorage.getItem("useremail") || "useremail";
  const userId = sessionStorage.getItem("userid") || "UserID";
  const userphone = sessionStorage.getItem("userphone") || "9999999999";

  const student = {
    school: "SYNTHOSPHERE ACADEMY",
    branch: "A UNIT OF SYNTHOSPHERE TECHNOLOGIES PVT. LTD.",
    name,
    std: userId,
    email: useremail,
    mobile: userphone,
    address:
      "6 no. Road, Synthosphere Technologies Private Limited, Sakshi Apartment, H. B. Town, Sodepur, Kolkata, West Bengal 700110",
  };

  // Original card dimensions
  const CARD_WIDTH = 496;
  const CARD_HEIGHT = 842;

  // Website preview size
  const PREVIEW_SCALE = 0.65;

  // Upload User Photo
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setUserPhoto(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // Download Both Sides in Original Dimensions
  const downloadCard = async () => {
    const element = downloadRef.current;

    if (!element) {
      alert("ID Card not ready yet!");
      return;
    }

    try {
      const images = Array.from(element.querySelectorAll("img"));

      await Promise.all(
        images.map((img) => {
          if (img.complete && img.naturalWidth > 0) {
            return Promise.resolve();
          }

          return new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve;
          });
        })
      );

      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
        width: CARD_WIDTH * 3,
        height: CARD_HEIGHT,
        windowWidth: CARD_WIDTH * 2,
      });

      const link = document.createElement("a");

      link.download = `${name.replace(/\s+/g, "_")}_IDCard.png`;
      link.href = canvas.toDataURL("image/png");

      link.click();
    } catch (error) {
      console.error("Download Error:", error);
      alert("Something went wrong while downloading!");
    }
  };

  // =======================
  // FRONT SIDE COMPONENT
  // =======================

  const FrontCard = () => (
    <div style={styles.card}>

      {/* Academy Header */}
      <div style={styles.header}>

        <div style={styles.logoWrap}>
          <img
            src={logo}
            alt="Academy Logo"
            style={styles.logoImg}
          />
        </div>

        <h2 style={styles.schoolTitle}>
          {student.school}
          <br />

          <span style={styles.branchText}>
            ({student.branch})
          </span>
        </h2>

        {/* User Photo */}
        <div style={styles.photoWrap}>
          <div style={styles.photoCircle}>
            <img
              src={userPhoto || user}
              alt="User"
              style={styles.photo}
            />
          </div>
        </div>

      </div>

      {/* Student Details */}
      <div style={styles.body}>

        <h1 style={styles.name}>
          {student.name}
        </h1>

        <div style={styles.stdBadge}>
          USER-ID : {student.std}
        </div>

        <div style={styles.details}>

          {/* Email - Enable if required */}
          {/*
          <div style={styles.row}>
            <span style={styles.label}>Email</span>
            <span style={styles.colon}>-</span>
            <span style={styles.value}>
              {student.email}
            </span>
          </div>
          */}

          <div style={styles.row}>
            <span style={styles.label}>Mobile No.</span>
            <span style={styles.colon}>-</span>
            <span style={styles.value}>
              {student.mobile}
            </span>
          </div>

          <div style={styles.website}>
            www.synthosphereacademy.com
          </div>

        </div>

      </div>

    </div>
  );

  // =======================
  // BACK SIDE COMPONENT
  // =======================

  const BackCard = () => (
    <div style={styles.card2}>

      <div style={styles.card2Inner}>

        {/* Watermark */}
        <div style={styles.watermarkText}>
          SYNTHOSPHERE
        </div>

        {/* Academy Logo */}
        <div style={styles.photoWrap2}>
          <div style={styles.photoCircle2}>
            <img
              src={logo}
              alt="Academy Logo"
              style={styles.photo2}
            />
          </div>
        </div>

        {/* Address and Mobile */}
        <div style={styles.body2}>

          <p style={styles.addressText}>
            {student.address}
          </p>

          <p style={styles.mobileText}>
            📞 6291583772
          </p>

          {/* Authorised Signature */}
          <div style={styles.signatureWrap}>

            <img
              src={sign}
              alt="Authorised Signature"
              style={styles.signatureImg}
            />

            <div style={styles.signatureLine}></div>

            <p style={styles.signatureText}>
              Authorised Signature
            </p>

          </div>

        </div>

      </div>

    </div>
  );

  return (
    <>
      {/* Photo Upload */}
      <div className="d-flex flex-column flex-md-row justify-content-center align-items-center mt-5 gap-2 px-3">

        <div
          className="fw-bold text-center"
          style={{ fontSize: "18px" }}
        >
          Please upload your photo here:
        </div>

        <input
          type="file"
          className="form-control"
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleImageChange}
          style={{ maxWidth: "260px" }}
        />

      </div>

      <div style={styles.page}>

        {/* =======================
            WEBSITE PREVIEW
        ======================= */}

        <div style={styles.previewWrapper}>

          <div
            style={{
              width: `${CARD_WIDTH * 3 * PREVIEW_SCALE}px`,
              height: `${CARD_HEIGHT * PREVIEW_SCALE}px`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "20px",
                width: `${CARD_WIDTH * 2 + 20}px`,
                height: `${CARD_HEIGHT}px`,
                transform: `scale(${PREVIEW_SCALE})`,
                transformOrigin: "top left",
              }}
            >
              <FrontCard />
              <BackCard />
            </div>
          </div>

        </div>

        {/* =======================
            ORIGINAL SIZE DOWNLOAD
        ======================= */}

        <div style={styles.hiddenDownloadWrapper}>

          <div
            ref={downloadRef}
            style={styles.downloadWrapper}
          >
            <FrontCard />
            <BackCard />
          </div>

        </div>

        {/* Download Button */}
        <button
          onClick={downloadCard}
          style={styles.downloadBtn}
        >
          ⬇ Download ID Card
        </button>

      </div>
    </>
  );
};

export default Idcard;


// =======================
// ALL STYLES
// =======================

const styles = {

  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    gap: "20px",
    overflow: "hidden",
  },

  // Website Preview
  previewWrapper: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    overflow: "hidden",
    padding: "10px 0",
  },

  // Hidden Original Size Wrapper
  hiddenDownloadWrapper: {
    position: "fixed",
    left: "-10000px",
    top: "0",
    width: "1012px",
    height: "842px",
    overflow: "hidden",
    zIndex: -1,
    pointerEvents: "none",
  },

  // Download Original Size
  downloadWrapper: {
    display: "flex",
    gap: "20px",
    padding: "0px",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    flexWrap: "nowrap",
    width: "1012px",
    height: "842px",
    boxSizing: "border-box",
  },

  downloadBtn: {
    padding: "14px 25px",
    border: "none",
    borderRadius: "10px",
    background: "#6A2BBF",
    color: "#fff",
    fontSize: "17px",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0px 6px 15px rgba(0,0,0,0.15)",
  },


  // =======================
  // FRONT SIDE
  // =======================

  card: {
    width: "496px",
    height: "842px",
    flex: "0 0 496px",
    boxSizing: "border-box",
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#ffffff",
    backgroundImage: `url(${frontBg})`,
    backgroundSize: "100% 100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },

  header: {
    height: "274px",
    background: "transparent",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    paddingTop: "32px",
    boxSizing: "border-box",
  },

  logoWrap: {
    position: "absolute",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "91px",
    height: "91px",
    borderRadius: "50%",
    background: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 6px 15px rgba(0,0,0,0.2)",
    zIndex: 2,
  },

  logoImg: {
    width: "72px",
    height: "72px",
    objectFit: "contain",
  },

  schoolTitle: {
    color: "#fff",
    fontWeight: "900",
    fontSize: "26px",
    textAlign: "center",
    letterSpacing: "0.8px",
    lineHeight: "1.2",
    padding: "90px 15px 0px",
    margin: 0,
    position: "relative",
    zIndex: 1,
  },

  branchText: {
    fontSize: "13px",
    fontWeight: "600",
    opacity: 0.95,
  },

  photoWrap: {
    position: "absolute",
    bottom: "-119px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 3,
  },

  photoCircle: {
    width: "183px",
    height: "183px",
    borderRadius: "50%",
    background: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 10px 25px rgba(0,0,0,0.18)",
    overflow: "hidden",
  },

  photo: {
    width: "183px",
    height: "183px",
    borderRadius: "50%",
    objectFit: "cover",
  },

  body: {
    padding: "125px 30px 25px",
    textAlign: "center",
    position: "relative",
    zIndex: 2,
  },

  name: {
    fontSize: "37px",
    margin: "0px",
    fontWeight: "900",
    color: "#a522a5",
    textTransform: "capitalize",
    overflowWrap: "anywhere",
    lineHeight: "1.2",
  },

  stdBadge: {
    display: "inline-block",
    marginTop: "20px",
    padding: "10px 24px",
    borderRadius: "10px",
    background: "#7A3AE0",
    color: "#fff",
    fontWeight: "700",
    fontSize: "21px",
  },

  details: {
    marginTop: "24px",
    textAlign: "left",
    fontSize: "20px",
    fontWeight: "700",
    color: "#111",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "155px 25px 1fr",
    gap: "5px",
    padding: "8px 0px",
  },

  label: {
    color: "#111",
  },

  colon: {
    textAlign: "center",
    fontWeight: "900",
  },

  value: {
    fontWeight: "800",
    color: "#333",
    wordBreak: "break-word",
  },

  website: {
    fontSize: "18px",
    display: "flex",
    justifyContent: "center",
    fontWeight: "700",
    color: "#555",
    marginTop: "18px",
  },


  // =======================
  // BACK SIDE
  // =======================

  card2: {
    width: "496px",
    height: "842px",
    flex: "0 0 496px",
    boxSizing: "border-box",
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#ffffff",
    backgroundImage: `url(${backBg})`,
    backgroundSize: "100% 100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },

  card2Inner: {
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: "40px",
    paddingBottom: "35px",
    height: "100%",
    boxSizing: "border-box",
    background: "transparent",
  },

  watermarkText: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%) rotate(-25deg)",
    fontSize: "52px",
    fontWeight: "900",
    color: "rgba(122, 58, 224, 0.08)",
    letterSpacing: "3px",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    userSelect: "none",
  },

  photoWrap2: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "25px",
    zIndex: 2,
  },

  photoCircle2: {
    width: "170px",
    height: "170px",
    borderRadius: "50%",
    background: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 8px 18px rgba(0,0,0,0.15)",
  },

  photo2: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "contain",
  },

  body2: {
    width: "100%",
    padding: "0px 35px 25px",
    textAlign: "center",
    zIndex: 2,
    boxSizing: "border-box",
  },

  addressText: {
    textAlign: "center",
    fontSize: "21px",
    fontWeight: "700",
    color: "#222",
    lineHeight: "1.7",
    padding: "0px 20px",
    margin: "15px 0px",
    overflowWrap: "anywhere",
  },

  mobileText: {
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "900",
    color: "#6A2BBF",
    margin: "12px 0px 25px",
  },

  signatureWrap: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    paddingRight: "45px",
    marginTop: "12%",
    boxSizing: "border-box",
  },

  signatureImg: {
    width: "170px",
    height: "55px",
    objectFit: "contain",
    marginBottom: "7px",
  },

  signatureLine: {
    width: "180px",
    height: "2px",
    background: "#333",
    marginBottom: "8px",
  },

  signatureText: {
    fontSize: "17px",
    fontWeight: "800",
    color: "#111",
  },

};
