import ChatMessage from "../models/ChatMessage.js";
import {
  generateHealthAssistantReply,
  isLiveAiConfigured,
} from "../services/aiService.js";

export async function getAiStatus(_req, res) {
  const configured = isLiveAiConfigured();
  return res.status(200).json({
    success: true,
    liveAiConfigured: configured,
    mode: configured ? "live-ai" : "demo",
    disclaimer:
      "CareAccess AI provides general educational health information only. It is not a doctor and cannot diagnose conditions or prescribe treatments.",
  });
}

export async function getChatHistory(req, res, next) {
  try {
    const messages = await ChatMessage.find({ user: req.user._id })
      .sort({ createdAt: 1 })
      .limit(100);

    return res.status(200).json({
      success: true,
      liveAiConfigured: isLiveAiConfigured(),
      messages,
    });
  } catch (error) {
    return next(error);
  }
}

export async function sendChatMessage(req, res, next) {
  try {
    const { message } = req.body;
    const userId = req.user._id;

    const priorMessages = await ChatMessage.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(8)
      .lean();

    const orderedHistory = priorMessages.reverse();

    const userMsg = await ChatMessage.create({
      user: userId,
      role: "user",
      content: message.trim(),
      metadata: { mode: "user-input" },
    });

    const aiResult = await generateHealthAssistantReply({
      message: message.trim(),
      history: orderedHistory,
    });

    const assistantMsg = await ChatMessage.create({
      user: userId,
      role: "assistant",
      content: aiResult.reply,
      metadata: {
        mode: aiResult.mode,
        provider: aiResult.provider,
        urgencyDetected: aiResult.urgencyDetected,
      },
    });

    return res.status(201).json({
      success: true,
      userMessage: userMsg,
      assistantMessage: assistantMsg,
      liveAiConfigured: isLiveAiConfigured(),
    });
  } catch (error) {
    return next(error);
  }
}

export async function clearChatHistory(req, res, next) {
  try {
    await ChatMessage.deleteMany({ user: req.user._id });
    return res.status(200).json({
      success: true,
      message: "Conversation history cleared.",
    });
  } catch (error) {
    return next(error);
  }
}
