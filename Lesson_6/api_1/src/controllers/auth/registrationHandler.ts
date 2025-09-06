import { User, UserRegister, users } from ".";
import getConnection from "../../db";

// INSERT INTO`northwind`.`users`(`email`, `password`, `age`, `address`) VALUES('nerya@gmail.com', 'test1122', '25', 'eilat');
export async function register(user: UserRegister): Promise<boolean> {
    const params = [user.userName, user.password, user.age, user.phone];
    const conn = await getConnection();
    const result = await conn.execute(getRegisterQuery(), params);
    // @ts-ignore
    const insertId = result[0].insertId;
    if (insertId) {
        // Insert default role for new user
        await conn.execute(
            "INSERT INTO users_roles (user_id, role) VALUES (?, ?)",
            [insertId, "viewer"] // You can change "viewer" to another default role if needed
        );
        return true;
    } else {
        return false;
    }
}

const getRegisterQuery = () => {
    return `INSERT INTO northwind.users (email, password, age, address) VALUES (?,?,?,?);`;
}