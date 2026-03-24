import { Ollama } from "@langchain/community/llms/ollama";
import { ChatOllama } from "@langchain/community/chat_models/ollama";
import { PromptTemplate } from "@langchain/core/prompts";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

// Example usage with langchain.js in TypeScript
async function main() {
    console.log('=== Ollama TypeScript Client with LangChain.js ===\n');
    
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
        const prompt = "您好，您近来怎么样？请回复简短些。";
        const result = await llm.invoke(prompt);
        console.log("Prompt:", prompt);
        console.log("Response:", result);
    } catch (error) {
        console.error("Failed to generate text:", error);
    }
    
    // Example 2: Using Prompt Templates with LCEL
    console.log('\n=== Using Prompt Templates ===');
    try {
        const promptTemplate = PromptTemplate.fromTemplate(
            "Tell me a short joke about {topic}."
        );
        
        // Use LCEL syntax
        const chain = promptTemplate.pipe(llm);
        
        const result = await chain.invoke({ topic: "computers" });
        console.log("Joke about computers:", result);
    } catch (error) {
        console.error("Failed to use prompt template:", error);
    }
    
    // Example 3: Chat interface with typed messages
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
    
    // Example 4: Sequential chain with LCEL (LangChain Expression Language)
    console.log('\n=== Sequential Chain ===');
    try {
        // First chain: Generate a topic
        const topicPrompt = PromptTemplate.fromTemplate(
            "Suggest a random topic for a short story."
        );
        
        // Use LCEL: prompt.pipe(llm)
        const topicChain = topicPrompt.pipe(llm);
        
        // First get the topic
        const topic = await topicChain.invoke({});
        console.log("Story Topic:", topic);
        
        // Second chain: Generate a story based on the topic
        const storyPrompt = PromptTemplate.fromTemplate(
            "Write a 2-sentence story about {storyTopic}."
        );
        
        // Use LCEL: prompt.pipe(llm)
        const storyChain = storyPrompt.pipe(llm);
        
        // Then use the topic to generate the story
        const story = await storyChain.invoke({ storyTopic: topic });
        console.log("Story:", story);
    } catch (error) {
        console.error("Failed to use sequential chain:", error);
    }
    
    // Example 5: Using Ollama specific parameters
    console.log('\n=== Using Ollama Parameters ===');
    try {
        const parameterizedLlm = new Ollama({
            baseUrl: "http://localhost:11434",
            model: "llama3.1:8b",
            temperature: 0.7,
            topP: 0.9,
            numPredict: 100,
        });
        
        const result = await parameterizedLlm.invoke("Write a short poem about programming.");
        console.log("Poem:", result);
    } catch (error) {
        console.error("Failed to use parameterized LLM:", error);
    }
}

// Run the example
main();