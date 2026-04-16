import { jsPDF } from "jspdf";

const generatePDF = (symptoms, analysis) => {
    const doc = new jsPDF();

    // Header section
    doc.setFontSize(22);
    doc.setTextColor(40, 44, 52);
    doc.text("MediConnect AI - Health Report", 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 30);
    doc.line(20, 35, 190, 35); // Horizontal line

    // Symptoms Section
    doc.setFont("helvetica", "bold");
    doc.text("Patient Symptoms:", 20, 50);
    doc.setFont("helvetica", "normal");
    doc.text(symptoms, 20, 60);

    const cleanResult = result
    .replace(/[#*]/g, "") // Saare # aur * hatane ke liye
    .replace(/\n\s*\n/g, "\n"); // Extra khali lines hatane ke liye

const splitResult = doc.splitTextToSize(cleanResult, 170);

    // AI Analysis Section
    doc.setFont("helvetica", "bold");
    doc.text("AI Professional Analysis:", 20, 80);
    doc.setFont("helvetica", "normal");
    
    // Auto-wrap text for long AI responses
    const splitText = doc.splitTextToSize(analysis, 170);
    doc.text(splitText, 20, 90);

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(200, 0, 0); // Red color for PDF disclaimer
    doc.setFont("helvetica", "bold"); // Bold font
    const disclaimer = "IMPORTANT: This is an AI-generated summary. Always consult a real doctor.";
    doc.text(disclaimer, 20, 280);
};

export default generatePDF;