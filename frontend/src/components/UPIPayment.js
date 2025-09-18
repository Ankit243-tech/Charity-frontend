import React, { useState, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Link } from 'react-router-dom';

const UPIPayment = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [amountError, setAmountError] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showTransactions, setShowTransactions] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [paymentStatus, setPaymentStatus] = useState('pending'); // 'pending', 'success', 'failed'
  const [timer, setTimer] = useState(60); // Timer in seconds

  const validateName = () => {
    const regex = /^[A-Za-z\s]+$/;
    if (name.trim() === "") {
      setNameError("Name cannot be empty");
    } else if (!regex.test(name)) {
      setNameError("Only alphabets are allowed");
    } else {
      setNameError("");
    }
  };

  const validatePhone = () => {
    if (phone.trim() === "") {
      setPhoneError("Phone number cannot be empty");
    } else if (!/^\d{10}$/.test(phone)) {
      setPhoneError("Phone number must be 10 digits");
    } else {
      setPhoneError("");
    }
  };

  const validateAmount = () => {
    if (amount.trim() === "") {
      setAmountError("Amount cannot be empty");
    } else if (amount < 1 || amount > 500000) {
      setAmountError("Amount must be between ₹1 and ₹500000");
    } else {
      setAmountError("");
    }
  };

  const generateUPIQRCode = () => {
    validateName();
    validatePhone();
    validateAmount();

    if (nameError || phoneError || amountError) {
      alert("Please correct the errors in the form.");
      return;
    }

    setShowQR(true);
    setPaymentStatus('pending'); // Reset payment status when QR code is generated
    setTimer(60); // Reset timer when QR code is generated
  };

  const confirmPayment = () => {
    setPaymentStatus('processing'); // Set payment status to processing
    // Simulate payment confirmation (replace with actual API call)
    setTimeout(() => {
      // Simulate success or failure based on a random number
      const isSuccess = Math.random() < 0.8; // 80% chance of success
      if (isSuccess) {
        setPaymentStatus('success');
        setShowQR(false);
        setShowSuccess(true);

        const newTransaction = {
          name: name,
          phone: phone,
          amount: amount,
          date: new Date().toLocaleDateString(),
          transactionId: Math.random().toString(36).substring(7).toUpperCase(), // Generate a random transaction ID
          paymentMethod: 'UPI',
        };

        setTransactions([...transactions, newTransaction]);
      } else {
        setPaymentStatus('failed');
        setShowQR(false);
      }
    }, 3000); // Simulate a 3-second delay for payment processing
  };

  const goBack = () => {
    setShowSuccess(false);
    setShowQR(false);
    setShowTransactions(false);
    setPaymentStatus('pending'); // Reset payment status when going back
    setTimer(60); // Reset timer when going back
  };

  const downloadPDF = () => {
    const input = document.getElementById('receipt-content');
    html2canvas(input)
      .then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF();
        pdf.addImage(imgData, 'PNG', 0, 0);
        pdf.save('Payment_Receipt.pdf');
      });
  };

  const toggleTransactions = () => {
    setShowTransactions(!showTransactions);
    setShowQR(false);
    setShowSuccess(false);
    setPaymentStatus('pending'); // Reset payment status when showing transactions
    setTimer(60); // Reset timer when showing transactions
  };

  const upiString = `upi://pay?pa=9849491258@ybl&pn=${name}&mc=&tid=&tr=&tn=Payment&am=${amount}&cu=INR`;

  const upiId = '9849491258@ybl';

  useEffect(() => {
    let intervalId;
    if (showQR && timer > 0 && paymentStatus === 'pending') {
      intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else if (timer === 0) {
      setPaymentStatus('failed'); // Set payment status to failed if timer runs out
      setShowQR(false);
      clearInterval(intervalId); // Clear the interval when timer reaches 0
    } else {
      clearInterval(intervalId); // Clear the interval if showQR is false or payment is not pending
    }
    return () => clearInterval(intervalId);
  }, [showQR, timer, paymentStatus]);

  return (
    <div className="main-wrapper">
      <style>{`
        /* General Styles */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Arial', sans-serif;
          background-color: #f0f4f8;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
        }

        .main-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          padding: 20px;
        }

        .container {
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          padding: 50px;
          width: 90%;
          max-width: 10000px;
          text-align: center;
          transition: all 0.3s ease;
          border: 1px solid #eee;
        }

        .container:hover {
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
          transform: translateY(-3px);
        }

        h2 {
          color: #2c3e50;
          font-size: 1.8em;
          margin-bottom: 25px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
        }

        .input-group {
          margin-bottom: 20px;
        }

        input {
          width: 100%;
          padding: 12px 15px;
          margin: 5px 0;
          border: 1px solid #ddd;
          border-radius: 10px;
          font-size: 16px;
          color: #333;
          transition: border-color 0.3s ease;
        }

        input:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 5px rgba(52, 152, 219, 0.3);
        }

        .error {
          color: #c0392b;
          font-size: 14px;
          margin-top: 5px;
          display: block;
          text-align: left;
        }

        button {
          padding: 12px 25px;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          cursor: pointer;
          width: 100%;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 0.3s ease;
        }

        button:hover {
          transform: translateY(-2px);
        }

        .pay-btn {
          background: #3498db;
          color: #fff;
          box-shadow: 0 2px 5px rgba(52, 152, 219, 0.5);
        }

        .pay-btn:hover {
          background: #2980b9;
          box-shadow: 0 3px 7px rgba(41, 128, 185, 0.6);
          transform: translateY(-2px);
        }

        .transaction-btn {
          background: #95a5a6;
          color: #fff;
          margin-top: 10px;
          box-shadow: 0 2px 5px rgba(149, 165, 166, 0.5);
        }

        .transaction-btn:hover {
          background: #7f8c8d;
          box-shadow: 0 3px 7px rgba(127, 140, 141, 0.6);
          transform: translateY(-2px);
        }

        .back-btn {
          background: #e74c3c;
          color: #fff;
          box-shadow: 0 2px 5px rgba(231, 76, 60, 0.5);
        }

        .back-btn:hover {
          background: #c0392b;
          box-shadow: 0 3px 7px rgba(192, 57, 43, 0.6);
          transform: translateY(-2px);
        }

        #qr-container,
        #success-page,
        #transaction-history {
          display: none;
        }

        #qr-container {
          display: ${showQR ? 'block' : 'none'};
        }

        #success-page {
          display: ${showSuccess ? 'block' : 'none'};
        }

        #transaction-history {
          display: ${showTransactions ? 'block' : 'none'};
        }

        .success-container {
          animation: fadeIn 1s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .checkmark-circle {
          width: 90px;
          height: 90px;
          background: #2ecc71;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          margin: auto;
          box-shadow: 0 0 15px rgba(46, 204, 113, 0.6);
          position: relative;
          animation: popIn 0.5s ease-in-out;
        }

        @keyframes popIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          80% {
            transform: scale(1.2);
            opacity: 1;
          }
          100% {
            transform: scale(1);
          }
        }

        .checkmark {
          width: 30px;
          height: 50px;
          border-right: 6px solid white;
          border-bottom: 6px solid white;
          transform: rotate(45deg);
        }

        .receipt {
          margin-top: 25px;
          text-align: left;
          padding: 20px;
          background: #f9f9f9;
          border-radius: 15px;
        }

        .receipt p {
          margin: 6px 0;
          font-size: 16px;
        }

        #pdf-logo {
          width: 100px;
          display: block;
          margin: auto;
        }

        /* Transaction History Styles */
        .transaction-list {
          list-style: none;
          padding: 0;
        }

        .transaction-list li {
          background-color: #f2f2f2;
          padding: 12px;
          margin-bottom: 8px;
          border-radius: 8px;
          text-align: left;
          border: 1px solid #ddd;
        }

        .instructions {
          margin-top: 20px;
          text-align: left;
        }

        .instructions h3 {
          font-size: 1.2em;
          margin-bottom: 10px;
        }

        .instructions ol {
          padding-left: 20px;
        }

        .instructions li {
          margin-bottom: 5px;
        }

        .payment-status {
          margin-top: 20px;
          font-size: 1.2em;
          font-weight: bold;
        }

        .timer {
          margin-top: 10px;
          font-size: 1em;
          color: #777;
        }

        .payment-methods {
          margin-top: 20px;
        }

        .payment-methods button {
          margin: 5px;
          padding: 10px 15px;
          border: 1px solid #ccc;
          border-radius: 5px;
          background-color: #f9f9f9;
          cursor: pointer;
        }

        .transaction-details {
          margin-top: 10px;
          font-size: 0.9em;
          color: #555;
        }

        .faq {
          margin-top: 30px;
          text-align: left;
        }

        .faq h3 {
          font-size: 1.2em;
          margin-bottom: 10px;
        }

        .faq p {
          margin-bottom: 10px;
        }

        .processing-indicator {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 20px;
        }

        .processing-indicator .spinner {
          border: 5px solid rgba(0, 0, 0, 0.1);
          border-left-color: #3498db;
          border-radius: 50%;
          width: 30px;
          height: 30px;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>

      {/* Payment Form */}
      <div
        className="container"
        style={{ display: (showQR || showSuccess || showTransactions) ? 'none' : 'block' }}
      >
        <h2>Enter Payment Details</h2>
        <div className="input-group">
          <input
            type="text"
            id="name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={validateName}
          />
          <span className="error" id="name-error">{nameError}</span>
        </div>
        <div className="input-group">
          <input
            type="text"
            id="phone"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={validatePhone}
          />
          <span className="error" id="phone-error">{phoneError}</span>
        </div>

        <div className="input-group">
          <input
            type="number"
            id="amount"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onBlur={validateAmount}
          />
          <span className="error" id="amount-error">{amountError}</span>
        </div>
        <button className="pay-btn" onClick={generateUPIQRCode}>
          Pay Now
        </button>
        <button className="transaction-btn" onClick={toggleTransactions}>
          Transaction History
        </button>
      </div>

      {/* QR Code for UPI Payment */}
      <div
        className="container"
        id="qr-container"
        style={{ display: showQR ? 'block' : 'none' }}
      >
        {paymentStatus === 'pending' && timer > 0 && (
          <>
            <h2>Scan & Pay via UPI</h2>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <QRCodeCanvas value={upiString} size={256} level="H" />
            </div>
            <p>Or use UPI ID: <strong>{upiId}</strong></p>
            <div className="instructions">
              <h3>How to Pay:</h3>
              <ol>
                <li>Open your UPI app (e.g., PhonePe, Google Pay, Paytm).</li>
                <li>Scan the QR code or enter the UPI ID.</li>
                <li>Enter the amount: ₹{amount}</li>
                <li>Confirm the payment.</li>
              </ol>
            </div>
            <div className="timer">Time remaining: {timer} seconds</div>
            <button className="pay-btn" onClick={confirmPayment}>
              I Have Paid
            </button>
          </>
        )}
        {paymentStatus === 'processing' && (
          <div className="processing-indicator">
            <p>Processing Payment...</p>
            <div className="spinner"></div>
          </div>
        )}
        {paymentStatus === 'failed' && (
          <p className="payment-status">Payment Failed. Please try again.</p>
        )}
        {timer === 0 && paymentStatus === 'pending' && (
          <p className="payment-status">Time expired. Please generate a new QR code.</p>
        )}
        <button className="back-btn" onClick={goBack}>
          Back
        </button>
      </div>

      {/* Payment Success Page */}
      <div className="container" id="success-page">
        <div className="checkmark-circle">
          <div className="checkmark"></div>
        </div>
        <h2>Payment Successful</h2>

        <div className="receipt" id="receipt-content">
          <img src="logo.png.jpg" alt="Company Logo" id="pdf-logo" />
          <h3>Receipt</h3>
          <p>
            <strong>Name:</strong> <span id="Donor-name">{name}</span>
          </p>
          <p>
            <strong>Phone Number:</strong> <span id="Donor-phone">{phone}</span>
          </p>
          <p>
            <strong>Amount Paid:</strong> ₹<span id="receipt-amount">{amount}</span>
          </p>
        </div>

        <button className="pay-btn" onClick={downloadPDF}>
          Print Receipt
        </button>
        <button className="back-btn" onClick={goBack}>
          Back
        </button>
      </div>

      {/* Transaction History */}
      <div className="container" id="transaction-history">
        <h2>Transaction History</h2>
        {transactions.length > 0 ? (
          <ul className="transaction-list">
            {transactions.map((transaction, index) => (
              <li key={index}>
                <strong>Date:</strong> {transaction.date}<br />
                <strong>Name:</strong> {transaction.name}<br />
                <strong>Phone:</strong> {transaction.phone}<br />
                <strong>Amount:</strong> ₹{transaction.amount}<br />
                <span className="transaction-details">Transaction ID: {transaction.transactionId}</span><br />
                <span className="transaction-details">Payment Method: {transaction.paymentMethod}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>No transactions yet.</p>
        )}
        <button className="back-btn" onClick={goBack}>Back</button>
      </div>

     

    
    </div>
  );
};

export default UPIPayment;