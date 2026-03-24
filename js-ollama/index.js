const { Ollama } = require("@langchain/community/llms/ollama");
const { ChatOllama } = require("@langchain/community/chat_models/ollama");
const { PromptTemplate } = require("@langchain/core/prompts");
const { LLMChain } = require("langchain/chains");
const { SystemMessage, HumanMessage } = require("@langchain/core/messages");

// Example usage with langchain.js
async function main() {
    console.log('=== Ollama JavaScript Client with LangChain.js ===\n');
    
    // Initialize Ollama LLM
    const llm = new Ollama({
        baseUrl: "http://localhost:11434",
        model: "llama3.1:8b",
    });
    
    // Initialize Ollama Chat Model
    const chatModel = new ChatOllama({
        baseUrl: "http://localhost:11434",
        model: "llama3.1:8b",
    });
    
    // Example 1: Basic text generation
    console.log('=== Basic Text Generation ===');
    try {
        const prompt = "Hello, how are you? Please keep the response short.";
        const result = await llm.invoke(prompt);
        console.log("Prompt:", prompt);
        console.log("Response:", result);
    } catch (error) {
        console.error("Failed to generate text:", error);
    }
    
    // Example 2: Using Prompt Templates
    console.log('\n=== Using Prompt Templates ===');
    try {
        const promptTemplate = PromptTemplate.fromTemplate(
            "Tell me a short joke about {topic}."
        );
        
        const chain = new LLMChain({
            llm,
            prompt: promptTemplate,
        });
        
        const result = await chain.call({ topic: "computers" });
        console.log("Joke about computers:", result.text);
    } catch (error) {
        console.error("Failed to use prompt template:", error);
    }
    
    // Example 3: Chat interface
    console.log('\n=== Chat Interface ===');
    try {
        const messages = [
            new SystemMessage("You are a helpful assistant."),
            new HumanMessage("What is the capital of France?"),
        ];
        
        const result = await chatModel.invoke(messages);
        console.log("User:", messages[1].content);
        console.log("Assistant:", result.content);
    } catch (error) {
        console.error("Failed to use chat interface:", error);
    }
    
    // Example 4: Sequential chain
    console.log('\n=== Sequential Chain ===');
    try {
        // First chain: Generate a topic
        const topicPrompt = PromptTemplate.fromTemplate(
            "Suggest a random topic for a short story."
        );
        
        const topicChain = new LLMChain({
            llm,
            prompt: topicPrompt,
            outputKey: "storyTopic",
        });
        
        // Second chain: Generate a story based on the topic
        const storyPrompt = PromptTemplate.fromTemplate(
            "Write a 2-sentence story about {storyTopic}."
        );
        
        const storyChain = new LLMChain({
            llm,
            prompt: storyPrompt,
            outputKey: "story",
        });
        
        // Combine chains
        const sequentialChain = topicChain.pipe(storyChain);
        
        // First get the topic
        const topicResult = await topicChain.invoke({});
        console.log("Story Topic:", topicResult.storyTopic);
        
        // Then use the topic to generate the story
        const storyResult = await storyChain.invoke({ storyTopic: topicResult.storyTopic });
        console.log("Story:", storyResult.story);
    } catch (error) {
        console.error("Failed to use sequential chain:", error);
    }
}

// Run the example
if (require.main === module) {
    main();
}

// Export for potential use in other files
module.exports = { main };