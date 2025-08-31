function login(callback) {

    console.log("frutuy")
  setTimeout(() => {
    console.log("✅ Logged in");
    callback();
    console.log("232")
  }, 1000);
}
login(() => console.log("✨ Callback executed"));