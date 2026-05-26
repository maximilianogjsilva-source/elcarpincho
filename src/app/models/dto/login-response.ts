export class LoginResponse{
    constructor(
        public username: String,
        public message: String,
        public jwt: String,
        public status: Boolean
    ){}
}