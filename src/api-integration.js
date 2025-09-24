import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export const generateResponse = async (messages, customerContext) => {
  const contextPrompt = `
Customer Context:
- Skin Type: ${customerContext.skinType || 'Unknown'}  
- Concerns: ${customerContext.concerns.join(', ') || 'None specified'}
- Current Routine: ${customerContext.currentRoutine.join(', ') || 'Not specified'}
- Sensitivities: ${customerContext.sensitivities.join(', ') || 'None known'}
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      { role: "system", content: SKINCARE_SPECIALIST_PROMPT + contextPrompt },
      ...messages
    ],
    temperature: 0.7,
    max_tokens: 800
  });

  return completion.choices[0].message.content;
};