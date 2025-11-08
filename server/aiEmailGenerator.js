import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || ''
});

/**
 * Generate personalized email using Claude AI
 * @param {Object} referralData - Referral data object
 * @param {string} referralData.customerName - Customer's name
 * @param {Object} referralData.referringBusiness - Business customer just visited
 * @param {string} referralData.referringBusiness.name - Referring business name
 * @param {string} referralData.referringBusiness.category - Referring business category
 * @param {Object} referralData.referredBusiness - Business being recommended
 * @param {string} referralData.referredBusiness.name - Referred business name
 * @param {string} referralData.referredBusiness.category - Referred business category
 * @param {string} referralData.referredBusiness.description - Referred business description (optional)
 * @param {string} referralData.referredBusiness.specialOffer - Special offer for referred business (optional)
 * @param {Object} referralData.context - Context information
 * @param {string} referralData.context.timeOfDay - Time of day (morning/afternoon/evening)
 * @param {string} referralData.context.reason - Reason for recommendation
 * @returns {Promise<{subject: string, body: string}>} Email subject and body
 */
export async function generatePersonalizedEmail(referralData) {
  const {
    customerName,
    referringBusiness,
    referredBusiness,
    context
  } = referralData;

  // Build prompt for Claude
  const prompt = `Generate a friendly 100-word email from ${referringBusiness.name} recommending ${referredBusiness.name} for ${context.reason}.

Context: ${context.timeOfDay}.
Tone: warm, local, conversational.
Include a specific reason why they'd enjoy this business.
No generic sales language.

Customer name: ${customerName || 'there'}
Referring business: ${referringBusiness.name} (${referringBusiness.category})
Recommended business: ${referredBusiness.name} (${referredBusiness.category})${referredBusiness.description ? `\nBusiness description: ${referredBusiness.description}` : ''}${referredBusiness.specialOffer ? `\nSpecial offer: ${referredBusiness.specialOffer}` : ''}

Please provide:
1. Three subject line options (short, catchy, friendly)
2. The email body (100 words max, warm and conversational)
${referredBusiness.specialOffer ? `3. Include the special offer naturally in the email body` : ''}

Format your response as JSON:
{
  "subject_options": ["option 1", "option 2", "option 3"],
  "body": "email body here"
}`;

  try {
    // Call Claude API
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    const responseText = message.content[0].text;
    
    // Parse JSON response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const emailContent = JSON.parse(jsonMatch[0]);
      
      // Return first subject option and body
      return {
        subject: emailContent.subject_options?.[0] || `Your next local spot: ${referredBusiness.name}`,
        body: emailContent.body,
        subject_options: emailContent.subject_options // Include all options for potential future use
      };
    }
    
    // Fallback if JSON parsing fails but we got a response
    return generateFallbackEmail(referralData);
    
  } catch (error) {
    console.error('Error generating email with Claude:', error);
    
    // Return generic email as fallback
    return generateFallbackEmail(referralData);
  }
}

/**
 * Generate fallback email when AI fails
 * @param {Object} referralData - Referral data object
 * @returns {{subject: string, body: string}} Fallback email
 */
function generateFallbackEmail(referralData) {
  const {
    customerName,
    referringBusiness,
    referredBusiness,
    context
  } = referralData;

  const greeting = customerName ? `Hi ${customerName}` : 'Hi there';
  const offerText = referredBusiness.specialOffer
    ? `\n\n🎁 Special offer: ${referredBusiness.specialOffer}`
    : '';

  return {
    subject: `Thanks for visiting ${referringBusiness.name}! Try ${referredBusiness.name} next`,
    body: `${greeting}!

Thanks for supporting ${referringBusiness.name} today. We think you'd love ${referredBusiness.name} as your next local stop.

${context.reason} It's a great ${referredBusiness.category} spot in the neighborhood.${referredBusiness.description ? ` ${referredBusiness.description}.` : ''}${offerText}

Stop by soon and keep supporting local!

Your LocalLoop Network`
  };
}

/**
 * Generate email with multiple subject line options
 * @param {Object} referralData - Referral data object
 * @returns {Promise<{subjects: string[], body: string}>} Multiple subject options and body
 */
export async function generateEmailWithOptions(referralData) {
  const result = await generatePersonalizedEmail(referralData);
  
  return {
    subjects: result.subject_options || [result.subject],
    body: result.body
  };
}

