import { useState } from "react";
import { ClipLoader } from "react-spinners"
import ReactSpeedometer from "react-d3-speedometer"

function App() {

  const [Go, setGo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [speed, setSpeed] = useState("___")
  function handleGo() {
    setGo(true);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }

  const handleStart = async () => {
    setSpeed("Testing...");

    const fileUrl = "https://cors-anywhere.herokuapp.com/https://download.thinkbroadband.com/5MB.zip";

    const startTime = performance.now();

    try {
      const response = await fetch(fileUrl, {
        cache: "no-store",
        headers: {
          "x-requested-with": "XMLHttpRequest"
        }
      });

      const blob = await response.blob();

      const endTime = performance.now();

      const duration = (endTime - startTime) / 1000;
      const bitsLoaded = blob.size * 8;
      const speedMbps = (bitsLoaded / duration) / (1024 * 1024);

      setSpeed(speedMbps.toFixed(2));
    } catch (err) {
      console.error("Download failed", err);
      setSpeed("Error");
    }
  };

  const handleReset = () => {
    setSpeed("___");
  };

  return (
    <>
      <div className="container">
        {!Go && (
          <div className="goBtn d-flex justify-content-center align-items-center vh-100">
            <button className="btn btn-primary rounded-circle fs-1 p-3" onClick={handleGo}>
              Go
            </button>
          </div>
        )}

        {Go && loading && (
          <div className="d-flex justify-content-center align-items-center vh-100">
            <ClipLoader size={70} color="#0d6efd" />
          </div>
        )}

        {Go && !loading && (
          <div className="layout d-flex justify-content-center align-items-center vh-100" data-bs-theme="dark">
            <div className="card shadow-lg p-4 text-center">
              <h1>Internet Speed Test</h1>
              <ReactSpeedometer
                maxValue={100}
                value={parseFloat(speed) || 0}
                needleColor="red"
                startColor="green"
                segments={5}
                endColor="blue"
                height={200}
              />
              <div className="functionBtn d-flex flex-row gap-5 mt-2 justify-content-center">
                <button className="btn btn-primary" onClick={handleStart}>Start</button>
                <button className="btn btn-light" onClick={handleReset}>Reset</button>
              </div>


              <div className="d-flex mt-2 justify-content-center align-items-center flex-column">
                <span className="fw-bold"><i className="bi bi-download"></i> DOWNLOAD <span className="text-muted fw-light">Mbps</span></span>
                <p>{speed}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default App
