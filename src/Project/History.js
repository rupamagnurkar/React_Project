
// function History()
// {
//      return(
//          <div >
           
//             <img src={require ('../images/ipl.jpg')}
//             alt="img not found" width={400} height={400}/>
//             <h4 >The Indian Premier League 2025 (IPL 2025) was the 18th season of India’s premier Twenty20
//              cricket tournament, organized by the Board of Control for Cricket in India (BCCI). The
//              tournament was held from 22 March to 3 June 2025, featuring 10 teams competing across 74 matches
//              in 13 venues throughout India. Branded as TATA IPL 2025, the season ended with Royal Challengers Bengaluru
//              winning their first-ever IPL title by defeating Punjab Kings in the final at the Narendra Modi Stadium. The 2025 season
//              was historic as it marked RCB’s maiden championship victory after many years of competition.</h4>
//         </div>
//     );
// }

// export default History;
function History() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "50px",
        padding: "50px",
        fontFamily: "Arial, sans-serif",
    
        margin: "50px",
      }}
    >
      {/* Left: Image */}
      <div>
        <img
          src={require("../images/ipl1.jpg")}
          alt="img not found"
          width={400}
          height={400}
          style={{ borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}
        />
      </div>

      {/* Right: Text */}
      <div style={{ maxWidth: "600px" }}>
        <h4 style={{ lineHeight: "1.8", color: 'black' }}>
          The Indian Premier League 2025 (IPL 2025) was the 18th season of India’s premier Twenty20
          cricket tournament, organized by the Board of Control for Cricket in India (BCCI). The
          tournament was held from 22 March to 3 June 2025, featuring 10 teams competing across 74 matches
          in 13 venues throughout India. Branded as TATA IPL 2025, the season ended with Royal Challengers Bengaluru
          winning their first-ever IPL title by defeating Punjab Kings in the final at the Narendra Modi Stadium. The 2025 season
          was historic as it marked RCB’s maiden championship victory after many years of competition.
        </h4>
      </div>
    </div>
  );
}

export default History;