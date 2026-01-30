const activityDiv = document.querySelector(".activity");
const filteredAnsDiv = document.querySelector(".filtered-answer");

class ActivityApp {
  static async getData(url) {
    try {
      const response = await fetch(url);
      const json = response.json();
      return json;
    } catch (err) {
      console.log(err);
      return err;
    }
  }

  static async renderActivity() {
    const data = await ActivityApp.getData(
      " https://bored.api.lewagon.com/api/activity",
    );

    activityDiv.innerText = "";
    const activity = document.createElement("p");
    activity.innerText = `Activity: ${data.activity}`;

    const type = document.createElement("p");
    type.innerText = `Type: ${data.type}`;

    activityDiv.append(activity, type);
  }

  static async renderFilteredActivity() {
    //get values from inputs
    const participantsRadio = document.querySelector(
      "[name=participants]:checked",
    );
    const activityType = document.querySelector("#activity-type").value;
    let isFree = document.querySelector("#checkbox").checked;

    // if (isFree) {
    //   isFree = 0;
    // }

    // if (!participantsRadio) {
    //   alert("Please select number of participants");
    //   return;
    // }

    let myURL = "https://bored.api.lewagon.com/api/activity?";
    let params = new URLSearchParams();

    if (participantsRadio && participantsRadio.value !== "All") {
      params.append("participants", participantsRadio.value);
    }

    if (activityType) {
      params.append("type", activityType);
    }

    if (isFree) {
      params.append("price", 0);
    }

    const data = await ActivityApp.getData(myURL + params.toString());
    console.log(data);
    if (data.error) {
      filteredAnsDiv.innerText = `Error: ${data.error}`;
    } else {
      filteredAnsDiv.innerText = "";

      const activity = document.createElement("p");
      activity.innerText = `Activity: ${data.activity}`;

      const type = document.createElement("p");
      type.innerText = `Type: ${data.type}`;

      const participants = document.createElement("p");
      participants.innerText = `Participants: ${data.participants}`;

      const free = document.createElement("p");
      free.innerText = `Price: ${data.price}`;

      filteredAnsDiv.append(activity, type, participants, free);
    }
    console.log(params.toString());
  }
}

const getActivityBtn = document.querySelector(".get-activity");
getActivityBtn.addEventListener("click", ActivityApp.renderActivity);

const filterBtn = document.querySelector(".filter");
filterBtn.addEventListener("click", ActivityApp.renderFilteredActivity);
