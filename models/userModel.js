import { supabase } from "../config/supabase.js";

export const findUserByEmail = async (email) => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error && error.code !== "PGRST116") throw error;
  return data;
};

export const createUser = async (email) => {
  const { data, error } = await supabase
    .from("users")
    .insert({ email })
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const updateUserOtp = async (email, otp, expiry, ip) => {
  const { data, error } = await supabase
    .from("users")
    .update({
      otp,
      otp_expiry: expiry,
      last_ip: ip,
      last_otp_request: new Date(),
      otp_attempts: 0
    })
    .eq("email", email)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const incrementOtpAttempts = async (email) => {
  // First, get the current value
  const { data: currentData, error: fetchError } = await supabase
    .from("users")
    .select("otp_attempts")
    .eq("email", email)
    .single();
  
  if (fetchError && fetchError.code !== 'PGRST116') throw fetchError; // Ignore "not found" error
  
  const currentAttempts = currentData?.otp_attempts || 0;
  
  // Then update with incremented value
  const { data, error } = await supabase
    .from("users")
    .update({ 
      otp_attempts: currentAttempts + 1,
      updated_at: new Date().toISOString()
    })
    .eq("email", email)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const markUserVerified = async (email) => {
  const { data, error } = await supabase
    .from("users")
    .update({
      is_verified: true,
      otp: null,
      otp_expiry: null,
      otp_attempts: 0
    })
    .eq("email", email)
    .select()
    .single();
  if (error) throw error;
  return data;
};
