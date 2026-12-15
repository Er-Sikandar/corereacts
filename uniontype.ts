// Union Types
// Union types allow a variable to accept multiple types.

type Status = "loading" | "success" | "error";
let apiStatus: Status = "loading";
apiStatus = "success";

// apiStatus = "pending"; // Error because pending not exist in Status

console.log(apiStatus);
