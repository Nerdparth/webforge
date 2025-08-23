// hooks/navbarsGetter.js
import { useEffect, useState } from "react";
import { supabase } from "../supabase.config";

export const useGetNavbars = () => {
  const [data, setData] = useState();
  
  const fetchComponents = async (component) => {
  const { data : element, error } = await supabase.from(component).select("*");
  console.log("Supabase Error : " + error)
  setData(element)
  }

  return { data, fetchComponents };
};
