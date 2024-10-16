import { createAsyncThunk } from "@reduxjs/toolkit";
import { UserRecordType } from "./type";
import { getUser } from "./fectData";

export const get_user = createAsyncThunk<UserRecordType | null>(
    "global/get_user",
    async () => {
        const data = await getUser()
        return data
    }
);