import { supabase } from "./supabase";

function caseFromRow(row) {
  return {
    id: row.id,
    caseNumber: row.case_number,
    clientName: row.client_name,
    court: row.court ?? "",
    lawyerId: row.lawyer_id ?? "",
    status: row.status,
    notes: row.notes ?? "",
  };
}

export async function getCases() {
  const { data, error } = await supabase
    .from("cases")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []).map(caseFromRow);
}

export async function addCase(values) {
  const { error } = await supabase.from("cases").insert({
    case_number: values.caseNumber.trim(),
    client_name: values.clientName.trim(),
    court: values.court.trim() || null,
    lawyer_id: values.lawyerId || null,
    notes: values.notes.trim() || null,
  });

  if (error) throw error;
}

export async function updateCaseStatus(id, status) {
  const { error } = await supabase
    .from("cases")
    .update({ status })
    .eq("id", id);

  if (error) throw error;
}

export async function deleteCase(id) {
  const { error } = await supabase.from("cases").delete().eq("id", id);
  if (error) throw error;
}

const HEARING_SELECT =
  "id, case_id, hearing_date, hearing_time, notes, cases(case_number, client_name, court)";

function hearingFromRow(row) {
  return {
    id: row.id,
    caseId: row.case_id,
    date: row.hearing_date,
    time: row.hearing_time ?? "",
    notes: row.notes ?? "",
    caseNumber: row.cases?.case_number ?? "",
    clientName: row.cases?.client_name ?? "",
    court: row.cases?.court ?? "",
  };
}

export async function getHearings(fromDate, toDate) {
  const { data, error } = await supabase
    .from("hearings")
    .select(HEARING_SELECT)
    .gte("hearing_date", fromDate)
    .lte("hearing_date", toDate)
    .order("hearing_date", { ascending: true })
    .order("hearing_time", { ascending: true });

  if (error) throw error;
  return (data ?? []).map(hearingFromRow);
}

export async function addHearing(values) {
  const { error } = await supabase.from("hearings").insert({
    case_id: values.caseId,
    hearing_date: values.date,
    hearing_time: values.time || null,
    notes: values.notes.trim() || null,
  });

  if (error) throw error;
}

export async function deleteHearing(id) {
  const { error } = await supabase.from("hearings").delete().eq("id", id);
  if (error) throw error;
}