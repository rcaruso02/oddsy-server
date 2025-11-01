import express from "express";
import bodyParser from "body-parser";
import twilio from "twilio";

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.post("/sms", (req, res) => {
  const message = req.body.Body;
  console.log("Incoming SMS:", message);

  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(`Hey bro 👊 Oddsy here. Got your text: "${message}"`);

  res.type("text/xml").send(twiml.toString());
});

app.get("/", (req, res) => res.send("Oddsy server is alive 💪"));

app.listen(3000, () => console.log("Server running on port 3000"));