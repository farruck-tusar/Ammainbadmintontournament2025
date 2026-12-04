// Put team photos in src/assets/teams/ named to match `image` (e.g. team-01.jpg).
// If no file exists, an initials tile is shown.
export interface Team {
  name: string;
  city: string;
  player1: string;
  player2: string;
  image: string;
}

const raw: [string, string, string, string][] = [
  ["Darmstadt", "Blitz", "Juven", "Akib"],
  ["Frankfurt am Main", "Vikings am Main", "Nirjhor Atiq", "Anik Rahman"],
  ["Essen", "SmashX", "Momen Al Reza", "Arko Saha"],
  ["Darmstadt", "BD Sportings Darmstadt", "Abir", "Saidur"],
  ["Giessen", "OneMi", "Shipon Ahamed", "Shovon Malakar"],
  ["Mannheim", "BD Tigers", "Niaz Habib", "Abdur Rahman"],
  ["Ludwigshafen", "Team Injured", "Foysal Karim", "Subrata Kirtonia"],
  ["Berlin & Hamburg", "Northern Shuttler", "Alif Khan", "Badhan"],
  ["Frankfurt am Main", "Shadow Strikers", "Nayeem", "Sandip Sarker"],
  ["Karlsruhe", "Team Karlsruhe", "Shaiful Islam", "Ishtiak Ahmed"],
  ["Bonn", "Shuttle Renegades", "Saiful Islam", "Mohammad Ashequr Rahman Saykat"],
  ["Mülheim", "Smash Titans", "Abul Kashem", "Perbon Mahbub Pantho"],
  ["Frankfurt am Main", "Shuttel Rokers", "Abdullah Hasan", "Fazley Rabbe"],
  ["Duisburg", "NRW Strikers", "Humayun Kabir", "Thufayel Ahmed"],
  ["Giessen", "Giessen Strikers", "Md Shajedur Hossain", "Pretom Kumar Saha"],
  ["Mannheim", "T&F Smashers", "Tareq Haque", "Fayme Shahriar"],
  ["Frankfurt am Main", "Frankfurt Bengal Smashers", "Rukan Uddin Md Faisal", "A F M Farid Hossain"],
  ["Frankfurt am Main", "Frankfurt Badminton Legends", "Mohammad Easa Molla", "Md Mehedi Hasan"],
  ["Hamburg", "Eagles", "Abidur Rahman Komol", "Shahriar Hossain Siam"],
  ["Frankfurt am Main", "MBSTU Smashers", "Md Rizwanul Islam", "Md Hasan Ali"],
];

export const teams: Team[] = raw.map(([city, name, player1, player2], i) => ({
  city, name, player1, player2, image: `team-${String(i + 1).padStart(2, "0")}.jpg`,
}));
