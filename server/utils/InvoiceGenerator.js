import { jsPDF } from "jspdf";

export const generateInvoice = (order) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text("MEDICAL INVOICE", 105, 20, { align: "center" });
    
    // Store & Order Info
    doc.setFontSize(12);
    doc.text(`Invoice No: INV-${order._id.substring(0, 8).toUpperCase()}`, 20, 40);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 50);
    doc.text(`Store: MediConnect Partner Pharmacy`, 20, 60);
    
    doc.line(20, 65, 190, 65);

    // Order Content
    doc.setFont("helvetica", "bold");
    doc.text("Items/Medicines", 20, 80);
    doc.text("Amount", 150, 80);
    
    doc.setFont("helvetica", "normal");
    const splitMedicines = doc.splitTextToSize(order.medicines, 120);
    doc.text(splitMedicines, 20, 90);
    doc.text(`Rs. ${order.amount}`, 150, 90);

    doc.line(20, 110, 190, 110);
    
    // Total
    doc.setFont("helvetica", "bold");
    doc.text(`Total Payable: Rs. ${order.amount}`, 130, 120);

    doc.setFontSize(10);
    doc.text("Thank you for using MediConnect!", 105, 150, { align: "center" });

    doc.save(`Invoice_${order._id.substring(0,5)}.pdf`);
};