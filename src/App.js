import "./App.css";
import { use, useEffect, useState } from "react";

// material UI Components
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";

// import axios
import axios from "axios";
import moment from "moment/moment";
import "moment/min/locales";
moment.locale("ar");

let cancelAxios = null;
function App() {
  const [dateAndTime, setDateAndTime] = useState("");
  console.log(dateAndTime);
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });

  useEffect(() => {
    setDateAndTime(moment().format("MMMM Do YYYY"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=31.7769&lon=35.2224&appid=59fa4be067db91204a88ae4f73be8052",

        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then(function (response) {
        // handle success
        const temp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;

        const minTemp = Math.round(response.data.main.min - 272.15);
        console.log(response.data);
        console.log(temp, max, min, description);
        setTemp({
          number: temp,
          description: description,
          min: min,
          max: max,
          icon: `https://openweathermap.org/img/wn/${icon}@2x.png`,
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });

    return () => {
      console.log("canceling");
      cancelAxios();
    };
  }, []);

  return (
    <div className="App">
      <Container maxWidth="sm">
        <div
          style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          {/* card */}
          <div
            style={{
              width: "100%",
              background: "rgb(28 52 91/ 36%)",
              borderRadius: "15px",
              color: "white",
              padding: "10px",
              boxShadow:
                "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
            }}
          >
            {/* Content */}
            <div dir="rtl">
              {/* city & time */}
              <div
                dir="rtl"
                style={{
                  display: "flex",
                  alignItems: "end",
                  justifyContent: "start",
                }}
              >
                <Typography variant="h2" style={{ margin: "20px" }}>
                  القدس
                </Typography>
                <Typography variant="h5" style={{ margin: "20px" }}>
                  {dateAndTime}
                </Typography>
              </div>
              {/*=== city & time ==*/}
              <hr />
              <div style={{ display: "flex", justifyContent: "space-around" }}>
                {/* Degree & Description */}
                <div>
                  {/* TEMP */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h1" style={{ textAlign: "right" }}>
                        {temp.number}
                      </Typography>

                      <img src={temp.icon} />
                    </div>
                    <Typography variant="h6">{temp.description}</Typography>

                    {/* MIN and MAX */}
                    <div style={{ display: "flex", gap: "1rem" }}>
                      <h5>الصغرى:{temp.min}</h5>

                      <h5>الكبرى:{temp.max}</h5>
                    </div>
                  </div>
                  {/*== TEMP ==*/}
                </div>

                {/* Degree & Description */}
                <CloudIcon style={{ fontSize: "200px" }} />
              </div>
              {/*== Content ==*/}
            </div>
          </div>
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "start",
              marginTop: "20px",
            }}
          >
            {" "}
          </div>
        </div>

        {/*=== card ===*/}
      </Container>
    </div>
  );
}

export default App;
