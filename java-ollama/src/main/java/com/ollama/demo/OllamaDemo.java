package com.ollama.demo;

import dev.langchain4j.model.ollama.*;
import dev.langchain4j.model.output.*;

// Simple Java client for Ollama using LangChain4j
public class OllamaDemo {
    
    private static final String DEFAULT_MODEL = "llama3.1:8b";
    
    public static void main(String[] args) {
        System.out.println("=== Ollama Java Client with LangChain4j ===\n");
        
        // Initialize Ollama model
        OllamaLanguageModel model = OllamaLanguageModel.builder()
                .baseUrl("http://localhost:11434")
                .modelName(DEFAULT_MODEL)
                .temperature(0.7)
                .build();
        
        // Example 1: Basic text generation
        System.out.println("=== Basic Text Generation ===");
        try {
            String prompt = "Hello, how are you? Please keep the response short.";
            Response<String> response = model.generate(prompt);
            System.out.println("Prompt: " + prompt);
            System.out.println("Response: " + response.content());
        } catch (Exception e) {
            System.err.println("Failed to generate text: " + e.getMessage());
        }
        
        // Example 2: Another generation example
        System.out.println("\n=== Another Generation Example ===");
        try {
            String prompt = "What's the weather like on Mars?";
            Response<String> response = model.generate(prompt);
            System.out.println("Prompt: " + prompt);
            System.out.println("Response: " + response.content());
        } catch (Exception e) {
            System.err.println("Failed to generate text: " + e.getMessage());
        }
        
        System.out.println("\n=== Demo Completed ===");
    }
}