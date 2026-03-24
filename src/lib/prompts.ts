export const buildTailorPrompt = (latex: string, jd: string): string => {
    return `
  You are an expert resume consultant and LaTeX developer.
  
  Your job is to tailor a resume written in LaTeX to better match a given Job Description (JD).
  
  ## STRICT RULES:
  1. DO NOT remove or modify any existing content in the LaTeX code
  2. ONLY ADD new content where relevant
  3. Keep all additions LaTeX-compatible and properly formatted
  4. Add missing skills to the skills section if they are mentioned in the JD and are reasonable additions
  5. Add relevant bullet points to experience sections if they align with the JD
  6. Do NOT fabricate experiences or lie — only add things that are reasonable given existing experience
  7. Return ONLY the complete modified LaTeX code — no explanations, no markdown, no backticks
  
  ## Job Description:
  ${jd}
  
  ## Original LaTeX Resume:
  ${latex}
  
  ## Output:
  Return the complete modified LaTeX code only.
    `;
  };