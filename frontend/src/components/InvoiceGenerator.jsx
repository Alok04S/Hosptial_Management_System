import { jsPDF } from "jspdf";

export const generateInvoice = (orderData) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("MEDICAL INVOICE", 20, 20);
    doc.setFontSize(12);
    doc.text(`Order ID: ${orderData._id}`, 20, 40);
    doc.text(`Medicines: ${orderData.medicines}`, 20, 50);
    doc.text(`Total Amount: ₹${orderData.amount}`, 20, 60);
    doc.text("Status: Paid", 20, 70);
    doc.save(`Invoice_${orderData._id}.pdf`);
};