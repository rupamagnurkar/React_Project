// import React from "react";
// import "./IPLTable.css";

// function IPLTable() {
//   const teams = [
//     {
//       team: "Chennai Super Kings",
//       played: 14,
//       won: 9,
//       lost: 5,
//       nrr: "+0.652",
//       points: 18
//     },
//     {
//       team: "Mumbai Indians",
//       played: 14,
//       won: 8,
//       lost: 6,
//       nrr: "+0.450",
//       points: 16
//     },
//     {
//       team: "Royal Challengers Bangalore",
//       played: 14,
//       won: 7,
//       lost: 7,
//       nrr: "+0.120",
//       points: 14
//     },
//     {
//       team: "Kolkata Knight Riders",
//       played: 14,
//       won: 6,
//       lost: 8,
//       nrr: "-0.210",
//       points: 12
//     },
//     {
//       team: "Rajasthan Royals",
//       played: 14,
//       won: 5,
//       lost: 9,
//       nrr: "-0.550",
//       points: 10
//     }
//   ];

//   return (
//     <div className="table-container">
//       <h2>IPL Points Table</h2>

//       <table>
//         <thead>
//           <tr>
//             <th>Rank</th>
//             <th>Team</th>
//             <th>Played</th>
//             <th>Won</th>
//             <th>Lost</th>
//             <th>NRR</th>
//             <th>Points</th>
//           </tr>
//         </thead>

//         <tbody>
//           {teams.map((team, index) => (
//             <tr key={index}>
//               <td>{index + 1}</td>
//               <td>{team.team}</td>
//               <td>{team.played}</td>
//               <td>{team.won}</td>
//               <td>{team.lost}</td>
//               <td>{team.nrr}</td>
//               <td>{team.points}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default IPLTable;

import React from "react";
import "./IPLTable.css";

function Teams() {
  const teams = [
    { team: "Chennai Super Kings", matches: 14, wins: 9, losses: 5, points: 18 },
    { team: "Mumbai Indians", matches: 14, wins: 8, losses: 6, points: 16 },
    { team: "Royal Challengers Bangalore", matches: 14, wins: 7, losses: 7, points: 14 },
    { team: "Kolkata Knight Riders", matches: 14, wins: 6, losses: 8, points: 12 },
    { team: "Rajasthan Royals", matches: 14, wins: 5, losses: 9, points: 10 },
    { team: "Sunrisers Hyderabad", matches: 14, wins: 7, losses: 7, points: 14 },
    { team: "Delhi Capitals", matches: 14, wins: 8, losses: 6, points: 16 },
    { team: "Punjab Kings", matches: 14, wins: 6, losses: 8, points: 12 },
    { team: "Lucknow Super Giants", matches: 14, wins: 5, losses: 9, points: 10 }
  ];

  return (
    <div className="table-container">
      <h2>IPL Points Table</h2>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Team</th>
            <th>Matches</th>
            <th>Wins</th>
            <th>Losses</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td> {/* Index column */}
              <td>{item.team}</td>
              <td>{item.matches}</td>
              <td>{item.wins}</td>
              <td>{item.losses}</td>
              <td>{item.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Teams;