import styled from "styled-components";

const StyledMain=styled.main`
    width: 70%;
    padding: 1% 2%;
    min-height: 100vh;
    text-align: center;
    font-size: calc(2px + 2vw);
    @media screen and (max-width:1000px){
        width:100%;
    }
`;

const StyledComDiv=styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: flex-start;
    width: 100%;
    margin: 5% 0;
    @media screen and (max-width: 1000px){
        flex-direction: column;
    }
`;

const StyledH3=styled.h3`
    text-align: center;
    margin: 2% 0;
    font-size: calc(2px + 2vw);
    color: #1f4e79;
`;

const StyledH5=styled.h5`
    padding-left: 5%;
    text-align: left;
    margin-top: 10%;
    font-size: calc(2px + 1.3vw);
    color:#1f4e79;
`;

const StyledH6=styled.h6`
    padding-left: 5%;    
    text-align: left;
    margin-top: 1%;    
    font-size: calc(2px + 1vw);
    color: #1f4e79;
`;

const StyledDetail=styled.div`
    text-align: left;
    padding: 1%;
    margin: 2% 0;
    font-size: calc(2px + 1vw);
`;


export default function Exp(){
    return (
        <StyledMain>
                    <StyledH3>Experiences</StyledH3>
                    <StyledComDiv>
                        <StyledH5>SmartOSC, Intern | <strong>Hanoi, Vietnam</strong></StyledH5>
                        <StyledH6><em>May 2025 - August 2025</em></StyledH6>
                        <StyledDetail>
                            <ul>
                                <li>Executed data collection processes using Python-based web scraping tools, gathered monthly data from 6,800 Shopee shops (~100,000 products) for market and revenue analysis.</li>
                                <li>Ensured data quality through Excel-based validation and error checks to support future AI and analytics projects.</li>
                            </ul>
                        </StyledDetail>
                    </StyledComDiv>
                </StyledMain>
    );
}