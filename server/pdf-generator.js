const PDFDocument = require('pdfkit');

function generateProposalPDF(data, res) {
  const doc = new PDFDocument({ margin: 50 });

  // Stream directly to the response
  doc.pipe(res);

  // Header
  doc.fontSize(20).text('Commercial Proposal', { align: 'center' });
  doc.moveDown();

  // Client & Sales Info
  doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
  doc.moveDown();

  doc.text(`Prepared for:`, { bold: true });
  doc.text(`${data.client_company}`);
  doc.text(`${data.client_contact} (${data.client_email})`);
  doc.moveDown();

  doc.text(`Prepared by:`, { bold: true });
  doc.text(`${data.sales_name} (${data.sales_email})`);
  doc.moveDown();

  // Intro Message
  doc.text('Message:', { bold: true });
  doc.text(data.intro_message);
  doc.moveDown();

  // Products Table Header
  const tableTop = doc.y;
  const itemX = 50;
  const descX = 150;
  const priceX = 400;
  const qtyX = 470;
  const totalX = 520;

  doc.font('Helvetica-Bold');
  doc.text('Item', itemX, tableTop);
  doc.text('Description', descX, tableTop);
  doc.text('Price', priceX, tableTop);
  doc.text('Qty', qtyX, tableTop);
  doc.text('Total', totalX, tableTop);
  doc.moveDown();
  doc.font('Helvetica');

  // Draw Line
  doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
  doc.moveDown(0.5);

  let totalAmount = 0;

  data.products.forEach((product) => {
    const y = doc.y;
    const lineTotal = product.price * product.quantity;
    totalAmount += lineTotal;

    doc.text(product.name, itemX, y, { width: 90 });
    doc.text(product.description, descX, y, { width: 240 });
    doc.text(`${product.price.toFixed(2)}€`, priceX, y);
    doc.text(product.quantity.toString(), qtyX, y);
    doc.text(`${lineTotal.toFixed(2)}€`, totalX, y);

    doc.moveDown();
  });

  doc.moveDown();
  doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
  doc.moveDown();

  // Grand Total
  doc.fontSize(14).font('Helvetica-Bold').text(`Grand Total: ${totalAmount.toFixed(2)}€`, { align: 'right' });

  // Footer
  doc.fontSize(10).font('Helvetica').text('Thank you for your business!', 50, 700, { align: 'center', width: 500 });

  doc.end();
}

module.exports = { generateProposalPDF };
