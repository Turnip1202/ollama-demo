use reqwest::blocking::Client;
use serde::{Deserialize, Serialize};
use std::error::Error;

// Ollama Client configuration
const OLLAMA_BASE_URL: &str = "http://localhost:11434";
const DEFAULT_MODEL: &str = "llama3.1:8b";

// Data structures for API responses and requests
#[derive(Debug, Serialize)]
struct GenerateRequest {
    model: String,
    prompt: String,
    stream: bool,
}

#[derive(Debug, Deserialize)]
struct GenerateResponse {
    model: String,
    created_at: String,
    response: String,
    done: bool,
}

#[derive(Debug, Serialize, Deserialize)]
struct Message {
    role: String,
    content: String,
}

#[derive(Debug, Serialize)]
struct ChatRequest {
    model: String,
    messages: Vec<Message>,
    stream: bool,
}

#[derive(Debug, Deserialize)]
struct ChatResponse {
    model: String,
    created_at: String,
    message: Message,
    done: bool,
}

#[derive(Debug, Deserialize)]
struct Model {
    name: String,
    modified_at: String,
    size: u64,
    digest: String,
    format: String,
    family: String,
    families: Vec<String>,
    parameter_size: String,
    quantization_level: String,
}

#[derive(Debug, Deserialize)]
struct ListModelsResponse {
    models: Vec<Model>,
}

// Ollama Client struct
struct OllamaClient {
    client: Client,
    base_url: String,
}

impl OllamaClient {
    // Create a new Ollama client
    fn new() -> Self {
        OllamaClient {
            client: Client::new(),
            base_url: OLLAMA_BASE_URL.to_string(),
        }
    }

    // Generate text from a prompt
    fn generate(&self, prompt: &str, model: Option<&str>) -> Result<String, Box<dyn Error>> {
        let model = model.unwrap_or(DEFAULT_MODEL);
        let request = GenerateRequest {
            model: model.to_string(),
            prompt: prompt.to_string(),
            stream: false,
        };

        let url = format!("{}/api/generate", self.base_url);
        let response = self.client.post(&url)
            .json(&request)
            .send()?
            .json::<GenerateResponse>()?;

        Ok(response.response)
    }

    // Chat with the model
    fn chat(&self, messages: Vec<Message>, model: Option<&str>) -> Result<Message, Box<dyn Error>> {
        let model = model.unwrap_or(DEFAULT_MODEL);
        let request = ChatRequest {
            model: model.to_string(),
            messages,
            stream: false,
        };

        let url = format!("{}/api/chat", self.base_url);
        let response = self.client.post(&url)
            .json(&request)
            .send()?
            .json::<ChatResponse>()?;

        Ok(response.message)
    }

    // List available models
    fn list_models(&self) -> Result<Vec<Model>, Box<dyn Error>> {
        let url = format!("{}/api/tags", self.base_url);
        let response = self.client.get(&url)
            .send()?
            .json::<ListModelsResponse>()?;

        Ok(response.models)
    }
}

fn main() -> Result<(), Box<dyn Error>> {
    println!("=== Ollama Rust Client ===\n");

    let client = OllamaClient::new();

    // Example 1: List available models
    println!("=== Available Models ===");
    match client.list_models() {
        Ok(models) => {
            for model in models {
                println!("- {} ({})
  Size: {} bytes
  Parameter Size: {}
  Quantization: {}\n", 
                    model.name, 
                    model.modified_at, 
                    model.size, 
                    model.parameter_size, 
                    model.quantization_level);
            }
        }
        Err(e) => println!("Failed to list models: {}", e),
    }

    // Example 2: Generate text
    println!("=== Basic Text Generation ===");
    let prompt = "Hello, how are you? Please keep the response short.";
    match client.generate(prompt, None) {
        Ok(response) => {
            println!("Prompt: {}", prompt);
            println!("Response: {}", response);
        }
        Err(e) => println!("Failed to generate text: {}", e),
    }

    // Example 3: Chat interface
    println!("\n=== Chat Interface ===");
    let messages = vec![
        Message { role: "system".to_string(), content: "You are a helpful assistant.".to_string() },
        Message { role: "user".to_string(), content: "What is the capital of France?".to_string() },
    ];

    match client.chat(messages, None) {
        Ok(response) => {
            println!("User: What is the capital of France?");
            println!("Assistant: {}", response.content);
        }
        Err(e) => println!("Failed to chat: {}", e),
    }

    // Example 4: Prompt template-like functionality
    println!("\n=== Prompt Template Example ===");
    let topic = "rust programming";
    let template_prompt = format!("Tell me a short fact about {}.", topic);
    
    match client.generate(&template_prompt, None) {
        Ok(response) => {
            println!("Prompt: {}", template_prompt);
            println!("Fact: {}", response);
        }
        Err(e) => println!("Failed to generate fact: {}", e),
    }

    println!("\n=== Demo Completed ===");
    Ok(())
}