// example of enums usage : errors (unauthorized, user doesn't exists, wrong creds, internal)

enum loginError {
    Unauthorized = "Unauthorized",
    UserNotFound = "User doesn't exists",
    WrongCredentials = "Wrong credentials",
    Internal = "Internal error"
};

const printError = (error: loginError) => {
    if (error === loginError.Unauthorized) {
        console.log("You are not authorized to access this resource");
    } else if (error === loginError.UserNotFound) {
        console.log("User doesn't exists");
    } else if (error === loginError.WrongCredentials) {
        console.log("Wrong credentials");
    } else {
        console.log("Internal error");
    }
};

printError(loginError.Unauthorized);