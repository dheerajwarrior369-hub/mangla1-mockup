/* Hindi / English. Hindi uses everyday factory words (ज़िपर, कटिंग, ऑर्डर) — not pure Hindi.
   Screens are written in English; in Hindi mode every screen, sheet and pop-up is passed through tr().
   Bills, challans and other PDFs stay English (GST documents). Names of styles, parties and people are not changed. */
'use strict';
let LANG = localStorage.getItem('mangla1.lang') || 'en';
const HI = {
  /* 1.2 — attendance, salary, store */
  'Colour and size you want, where to send…': 'कौन सा रंग और साइज़ चाहिए, कहाँ भेजें…', 'Colours, sizes, boxes, need by…': 'रंग, साइज़, कितने डिब्बे, कब तक चाहिए…', 'What do you need? Style, quantity, colour…': 'क्या चाहिए? स्टाइल, मात्रा, रंग…',
  'Mangla will call to confirm the address. The sample reaches you in 3–5 days.': 'मंगला पता पक्का करने के लिए कॉल करेगा। सैंपल 3–5 दिन में पहुँचेगा।', 'Mangla will call you within one working day.': 'मंगला एक कामकाजी दिन में आपको कॉल करेगा।',
  '10-digit mobile': '10 अंकों का मोबाइल', 'Shop / company name': 'दुकान / कंपनी का नाम', 'e.g. 5 boxes': 'जैसे 5 डिब्बे', 'Photos, colours, bulk orders': 'फ़ोटो, रंग, बड़े ऑर्डर', 'Search: rain suit, ladies coat, kids…': 'खोजें: रेन सूट, लेडीज़ कोट, किड्स…',
  'Workers don’t need the app — only their attendance and pay are kept.': 'वर्कर को ऐप की ज़रूरत नहीं — सिर्फ़ हाज़िरी और पेमेंट रखी जाती है।', 'Taken off from this month’s salary.': 'इस महीने की सैलरी से कटेगा।',
  'Attendance': 'हाज़िरी', 'Attendance & salary': 'हाज़िरी और सैलरी', 'Salary': 'सैलरी', 'Staff Salary': 'स्टाफ सैलरी', 'Staff salary': 'स्टाफ सैलरी', 'Present': 'हाज़िर', 'Present today': 'आज हाज़िर', 'present': 'हाज़िर',
  'Absent': 'गैरहाज़िर', 'absent': 'गैरहाज़िर', 'Half day': 'आधा दिन', 'half day': 'आधा दिन', 'half': 'आधा', 'Not marked': 'नहीं लगी', 'Mark all present': 'सबकी हाज़िरी लगाएं', 'marked present': 'की हाज़िरी लगी',
  'Sunday holiday': 'रविवार छुट्टी', 'Workers': 'वर्कर', 'Worker': 'वर्कर', 'Add worker': 'वर्कर जोड़ें', 'Remove worker': 'वर्कर हटाएं', 'Staff': 'स्टाफ', 'daily wage': 'रोज़ की दिहाड़ी', 'Daily wage': 'रोज़ की दिहाड़ी', 'monthly': 'महीने की सैलरी', 'Monthly': 'महीने की सैलरी', 'Monthly salary': 'महीने की सैलरी',
  'Paid days': 'पेमेंट वाले दिन', 'paid days': 'पेमेंट वाले दिन', 'Advance': 'एडवांस', 'advance': 'एडवांस', 'Advances': 'एडवांस', 'Advance taken': 'लिया हुआ एडवांस', 'Give advance': 'एडवांस दें', 'Advance saved': 'एडवांस सेव हुआ',
  'To pay': 'देना है', 'Mark paid': 'पेमेंट हो गया', 'Salary paid': 'सैलरी दे दी', 'Salary slip': 'सैलरी स्लिप', 'Salary Slips': 'सैलरी स्लिप', 'Paid': 'दे दिया', 'Due': 'बाकी', 'Paid by': 'कैसे दिया', 'so far': 'अब तक', 'Salary for': 'सैलरी', 'Yesterday': 'कल', 'Today': 'आज',
  'Work': 'काम', 'Name': 'नाम', 'Amount ₹': 'रकम ₹', 'Worker added': 'वर्कर जोड़ा गया', 'Removed': 'हटा दिया',
  'Welcome': 'स्वागत', 'Store': 'स्टोर', 'Enter the store': 'स्टोर में जाएं', 'For Mangla team': 'मंगला टीम के लिए', 'Select · get a sample · place order': 'चुनें · सैंपल मंगाएं · ऑर्डर दें',
  'Select': 'चुनें', 'Pick a style': 'स्टाइल चुनें', 'Get sample': 'सैंपल मंगाएं', 'Get a sample': 'सैंपल मंगाएं', 'Check it in hand': 'हाथ में देखें', 'Place order': 'ऑर्डर दें', 'We make & send': 'हम बनाकर भेजेंगे',
  'Send sample request': 'सैंपल के लिए भेजें', 'Send order': 'ऑर्डर भेजें', 'Send enquiry': 'पूछताछ भेजें', 'I am a': 'मैं हूँ', 'Shop': 'दुकान', 'Dealer': 'डीलर', 'Company': 'कंपनी', 'Firm': 'फर्म', 'Your name': 'आपका नाम', 'Mobile': 'मोबाइल', 'City': 'शहर', 'Quantity': 'मात्रा',
  'Your sample': 'आपका सैंपल', 'What you need': 'क्या चाहिए', 'Talk to us': 'हमसे बात करें', 'Call Mangla': 'मंगला को कॉल करें', 'WhatsApp us': 'WhatsApp करें', 'Need something else?': 'कुछ और चाहिए?', 'Tell us what you need': 'बताइए क्या चाहिए',
  'Sample request sent': 'सैंपल की रिक्वेस्ट भेज दी', 'Order sent': 'ऑर्डर भेज दिया', 'Enquiry sent': 'पूछताछ भेज दी', 'See more styles': 'और स्टाइल देखें', 'Minimum order': 'कम से कम ऑर्डर', 'Sample': 'सैंपल', 'Sizes': 'साइज़', 'Colours': 'रंग', 'Packing': 'पैकिंग', 'Fabric': 'कपड़ा',
  'Enter your name': 'अपना नाम लिखें', 'Enter a 10-digit mobile': '10 अंकों का मोबाइल लिखें', 'Sample request from app': 'ऐप से सैंपल रिक्वेस्ट', 'New order from app': 'ऐप से नया ऑर्डर', 'New enquiry from app': 'ऐप से नई पूछताछ',
  /* 1.1 — EHN refinements + live map */
  'Live Map': 'लाइव मैप', 'live': 'लाइव', 'visit': 'विज़िट', 'Live': 'लाइव', 'Last seen': 'आखिरी बार', 'min ago': 'मिनट पहले', 'just now': 'अभी', 'visits': 'विज़िट', 'km today': 'km आज',
  'Share live location': 'लाइव लोकेशन शेयर करें', 'Sharing my live location': 'मेरी लाइव लोकेशन शेयर हो रही है', 'This phone': 'यह फ़ोन', 'Start': 'शुरू', 'Stop': 'बंद',
  'For salesmen: turn on in the morning, your dot moves on the map': 'सेल्समैन: सुबह चालू करें, मैप पर आपका पॉइंट चलेगा', 'Waiting for GPS…': 'GPS का इंतज़ार…', 'Visit at': 'विज़िट',
  'Sharing live location': 'लाइव लोकेशन शेयर हो रही है', 'Stopped sharing': 'शेयर बंद', 'Directions': 'रास्ता',
  'Monday': 'सोमवार', 'Tuesday': 'मंगलवार', 'Wednesday': 'बुधवार', 'Thursday': 'गुरुवार', 'Friday': 'शुक्रवार', 'Saturday': 'शनिवार', 'Sunday': 'रविवार',
  'January': 'जनवरी', 'February': 'फ़रवरी', 'July': 'जुलाई', 'August': 'अगस्त', 'September': 'सितंबर', 'October': 'अक्टूबर', 'November': 'नवंबर',
  'Good morning, Mishra ji': 'नमस्ते, मिश्रा जी', 'Good afternoon, Mishra ji': 'नमस्ते, मिश्रा जी', 'Good evening, Mishra ji': 'नमस्ते, मिश्रा जी',
  'Edit task': 'काम बदलें', 'Save changes': 'बदलाव सेव करें', 'Other date': 'दूसरी तारीख', 'Send on WhatsApp': 'WhatsApp पर भेजें', 'Delete': 'डिलीट', 'Edit': 'बदलें',
  'Delete this task?': 'यह काम डिलीट करें?', 'Press and hold a task to edit, send on WhatsApp or delete. Swipe left to delete.': 'काम को दबाकर रखें: बदलें, WhatsApp पर भेजें या डिलीट करें। बाएँ खिसकाकर डिलीट।',
  'New party': 'नई पार्टी', 'Name, type, area and mobile — then take the order': 'नाम, टाइप, एरिया और मोबाइल — फिर ऑर्डर लें', 'Party added': 'पार्टी जुड़ गई',
  'Stock history': 'स्टॉक हिसाब', 'Correct stock': 'स्टॉक ठीक करें', 'Actual stock': 'असली स्टॉक', 'Reason': 'वजह', 'Stock corrected': 'स्टॉक ठीक हुआ',
  'Revise PO': 'PO बदलें', 'Delete PO': 'PO डिलीट', 'Mark sent': 'भेजा', 'Mark received': 'माल आ गया', 'Marked sent': 'भेज दिया',
  'Mark paid': 'पेमेंट आ गई', 'Mark due': 'बाकी करें', 'Delete bill': 'बिल डिलीट', 'Change amount': 'रकम बदलें', 'Delete receipt': 'रसीद डिलीट', 'Delete challan': 'चालान डिलीट',
  'Plan cutting': 'कटिंग प्लान करें', 'Mark posted': 'पोस्ट हो गया',
  /* tabs, home */
  'Home': 'होम', 'Tasks': 'काम', 'Alerts': 'अलर्ट', 'Me': 'मैं', 'Quick': 'जल्दी से',
  'Good morning, Mishra ji': 'नमस्ते, मिश्रा जी', 'Wednesday, 16 December': 'बुधवार, 16 दिसंबर',
  'Barish ka Asli Sathi': 'बारिश का असली साथी',
  'Low stock': 'कम स्टॉक', 'To approve': 'मंज़ूरी बाकी', 'Open orders': 'खुले ऑर्डर', 'With karigar': 'कारीगर के पास', 'Udhari': 'उधारी',
  'Production': 'प्रोडक्शन', 'Sales': 'सेल्स', 'Accounting': 'हिसाब-किताब', 'Digital': 'डिजिटल',
  'lots running': 'लॉट चालू', 'open orders': 'खुले ऑर्डर', 'udhari': 'उधारी', 'posts this week': 'पोस्ट इस हफ़्ते',
  'Cutting': 'कटिंग', 'Karigar': 'कारीगर', 'Order': 'ऑर्डर', 'Challan': 'चालान', 'Bill': 'बिल', 'Payment': 'पेमेंट',
  /* production */
  'Raw Material': 'कच्चा माल', 'Raw material': 'कच्चा माल', 'Production Plan': 'प्रोडक्शन प्लान', 'Production plan': 'प्रोडक्शन प्लान',
  'Lots': 'लॉट', 'Lot': 'लॉट', 'Karigar Job Work': 'कारीगर जॉब वर्क', 'Daily Packing': 'रोज़ की पैकिंग', 'Finished Goods': 'तैयार माल', 'Finished goods': 'तैयार माल',
  'Purchase Orders': 'खरीद ऑर्डर (PO)', 'Purchase orders': 'खरीद ऑर्डर (PO)', 'Purchase order': 'खरीद ऑर्डर', 'Costing Lab': 'कॉस्टिंग लैब',
  'Raw material signal': 'कच्चे माल का सिग्नल', 'Lots on the floor': 'फ़्लोर पर चल रहे लॉट', 'good': 'ठीक', 'watch': 'ध्यान दें', 'low': 'कम',
  'Cut': 'कटा', 'Stitching': 'सिलाई', 'Sealing & checking': 'सीलिंग और चेकिंग', 'Seam sealing & checking': 'सीम सीलिंग और चेकिंग', 'Packed': 'पैक हुआ',
  'Cut → Stitching → Sealing & checking → Packed': 'कटिंग → सिलाई → सीलिंग और चेकिंग → पैकिंग',
  'Issue to karigar': 'कारीगर को दें', 'Pieces back from': 'पीस वापस आए —', 'Pieces back': 'पीस वापस', 'Checking done — pack': 'चेकिंग हो गई — पैक करें',
  'Pack into stock': 'स्टॉक में पैक करें', 'See stock of this style': 'इस स्टाइल का स्टॉक देखें', 'Not issued yet': 'अभी दिया नहीं', 'Waiting': 'बाकी',
  'Back': 'वापस', 'With them': 'उनके पास', 'Unpaid pcs': 'बिना पेमेंट पीस', 'Wages due': 'मज़दूरी बाकी', 'Pieces out': 'बाहर गए पीस',
  'Piece rates': 'पीस रेट', 'Pay wages': 'मज़दूरी दें', 'Pay by': 'पेमेंट का तरीका', 'Hisaab': 'हिसाब', 'Units': 'यूनिट', 'machines': 'मशीनें',
  'New lot': 'नया लॉट', 'Save lot': 'लॉट सेव करें', 'Pieces cut': 'कटे पीस', 'Fabric used': 'लगा कपड़ा', 'Cut by': 'किसने काटा', 'Fabric': 'कपड़ा',
  'Style': 'स्टाइल', 'Colour': 'रंग', 'Pieces by size': 'साइज़ के हिसाब से पीस', 'Total': 'कुल', 'Give task to': 'काम किसे दें', 'When': 'कब',
  'Today': 'आज', 'Tomorrow': 'कल', 'Yesterday': 'कल', 'Upcoming': 'आने वाले', 'Done': 'हो गया', 'Date': 'तारीख',
  'Material check': 'माल की जाँच', 'Give task': 'काम दें', 'Season need': 'सीज़न की ज़रूरत', 'Booked for the season vs stock': 'सीज़न बुकिंग बनाम स्टॉक',
  'Plan from dealers’ advance bookings': 'डीलर की एडवांस बुकिंग से प्लान', 'New plan': 'नया प्लान', 'No plans': 'कोई प्लान नहीं',
  'On the floor': 'फ़्लोर पर', 'Stock in pieces': 'स्टॉक (पीस में)', 'Plan production': 'प्रोडक्शन प्लान करें', 'Send photo & rate': 'फ़ोटो और रेट भेजें',
  'Make purchase order': 'खरीद ऑर्डर बनाएँ', 'Stock received': 'माल आया', 'Add bill photo': 'बिल की फ़ोटो', 'Minimum level': 'कम से कम स्टॉक',
  'Supplier': 'सप्लायर', 'Last received': 'आखिरी बार आया', 'Rate': 'रेट', 'Category': 'कैटेगरी', 'Items': 'आइटम', 'Delivery by': 'डिलीवरी तक',
  'Approve': 'मंज़ूर करें', 'Reject': 'मना करें', 'Awaiting approval': 'मंज़ूरी बाकी', 'Approved': 'मंज़ूर', 'Received': 'आ गया', 'Rejected': 'मना',
  'PDF for supplier': 'सप्लायर के लिए PDF', 'Material received': 'माल आ गया', 'Open PDF': 'PDF खोलें', 'Send for approval': 'मंज़ूरी के लिए भेजें',
  'Quantity': 'मात्रा', 'Item': 'आइटम', 'Enough stock': 'स्टॉक काफ़ी है', 'Near minimum': 'कम होने वाला', 'Below minimum — order now': 'कम है — अभी मँगवाएँ',
  'Cost sheet': 'लागत शीट', 'Cost per piece': 'एक पीस की लागत', 'Margin / pc': 'मार्जिन / पीस', 'Margin': 'मार्जिन', 'Enter PIN': 'PIN डालें',
  'Lots ready to pack': 'पैकिंग के लिए तैयार लॉट', 'pcs packed': 'पीस पैक हुए',
  /* raw material names */
  'Nylon zip': 'नायलॉन ज़िपर', 'Press button (set)': 'प्रेस बटन (सेट)', 'Velcro': 'वेल्क्रो', 'Elastic': 'इलास्टिक', 'Hood drawcord': 'हुड की डोरी',
  'Cord stopper': 'डोरी स्टॉपर', 'Reflective tape': 'रिफ़्लेक्टिव टेप', 'Seam sealing tape': 'सीम सीलिंग टेप', 'Thread cone': 'धागे की कोन',
  'MANGLA woven label': 'MANGLA लेबल', 'Size labels (all sizes)': 'साइज़ लेबल', 'Hang tag with MRP': 'MRP टैग', 'PP pouch (printed)': 'PP पाउच',
  'SF pouch (printed)': 'SF पाउच', 'Poly bag': 'पॉली बैग', 'Carton': 'कार्टन', 'BOPP tape roll': 'टेप रोल', 'Mesh lining': 'जाली अस्तर',
  'Printed polyester (ladies)': 'प्रिंटेड पॉलिएस्टर (लेडीज़)', 'Trims': 'ट्रिम्स', 'Thread': 'धागा', 'Labels': 'लेबल', 'Packing': 'पैकिंग',
  /* sales */
  'Distributors': 'डिस्ट्रीब्यूटर', 'Wholesalers': 'होलसेलर', 'Retailers': 'रिटेलर', 'Institutionals': 'संस्थान', 'Distributor': 'डिस्ट्रीब्यूटर', 'Wholesaler': 'होलसेलर', 'Retailer': 'रिटेलर', 'Institutional': 'संस्थान',
  'Orders': 'ऑर्डर', 'Season Booking': 'सीज़न बुकिंग', 'Catalogue': 'कैटलॉग', 'Salesman Map': 'सेल्समैन मैप', 'Beat Plan': 'बीट प्लान', 'Daily Report': 'रोज़ की रिपोर्ट',
  'Daily Sales Report': 'रोज़ की सेल्स रिपोर्ट', 'Dispatch Challan': 'डिस्पैच चालान', 'Dispatch Challans': 'डिस्पैच चालान', 'Latest orders': 'नए ऑर्डर', 'Leads': 'लीड',
  'Pending': 'बाकी', 'Booked': 'बुक', 'Dispatched': 'भेज दिया', 'Delivered': 'पहुँच गया', 'Bookings': 'बुकिंग', 'Open': 'खुले',
  'Take order / booking': 'ऑर्डर / बुकिंग लें', 'Receive payment': 'पेमेंट लें', 'Call': 'कॉल', 'WhatsApp': 'WhatsApp', 'Map': 'मैप', 'Visit': 'विज़िट',
  'Mobile': 'मोबाइल', 'State': 'राज्य', 'Salesman': 'सेल्समैन', 'Last visit': 'पिछली विज़िट', 'Next visit': 'अगली विज़िट', 'Avg. pay': 'औसत पेमेंट', 'This season': 'इस सीज़न',
  'Order type': 'ऑर्डर का प्रकार', 'Ready stock': 'रेडी स्टॉक', 'Add style': 'स्टाइल जोड़ें', 'Save order': 'ऑर्डर सेव करें', 'No styles yet': 'अभी कोई स्टाइल नहीं',
  'Add to order': 'ऑर्डर में जोड़ें', 'Mark packed': 'पैक हो गया', 'Make dispatch challan': 'डिस्पैच चालान बनाएँ', 'Make bill': 'बिल बनाएँ',
  'To make for the season': 'सीज़न के लिए बनाना है', 'make': 'बनाने', 'Ready': 'तैयार', 'Pieces': 'पीस', 'Value': 'कीमत', 'All months': 'सारे महीने',
  'Send on WhatsApp': 'WhatsApp पर भेजें', 'See stock': 'स्टॉक देखें', 'Model': 'मॉडल', 'Type': 'टाइप', 'Sizes': 'साइज़', 'Colours': 'रंग',
  'Check in': 'चेक-इन', 'Shop photo': 'दुकान की फ़ोटो', 'Photo added ✓': 'फ़ोटो लग गई ✓', 'Vehicle': 'गाड़ी', 'Transport': 'ट्रांसपोर्ट', 'Save challan': 'चालान सेव करें',
  'Sales dispatch': 'सेल्स डिस्पैच', 'Job work (to karigar)': 'जॉब वर्क (कारीगर को)', 'visits': 'विज़िट', 'checked in': 'चेक-इन', 'last': 'आखिरी', 'All': 'सभी',
  /* leads */
  'New': 'नई', 'Contacted': 'बात हुई', 'Catalogue sent': 'कैटलॉग भेजा', 'Sample sent': 'सैंपल भेजा', 'Rate talk': 'रेट की बात', 'Won': 'मिल गई', 'Lost': 'हाथ से गई',
  'Open leads': 'खुली लीड', 'Possible business': 'संभावित बिज़नेस', 'Follow up today': 'आज फ़ॉलो-अप', 'All open': 'सभी खुली', 'Where leads come from': 'लीड कहाँ से आ रही हैं',
  'New lead': 'नई लीड', 'Save lead': 'लीड सेव करें', 'Source': 'सोर्स', 'Buyer type': 'खरीदार का प्रकार', 'Follow-up by': 'फ़ॉलो-अप कौन करेगा', 'Next follow-up': 'अगला फ़ॉलो-अप',
  'Possible': 'संभावित', 'Follow-up': 'फ़ॉलो-अप', 'follow-up': 'फ़ॉलो-अप', 'Note': 'नोट', 'Stage': 'स्टेज', 'Needs': 'ज़रूरत', 'History': 'हिस्ट्री', 'Won — make party & order': 'मिल गई — पार्टी और ऑर्डर बनाएँ',
  'Open party': 'पार्टी खोलें', 'Lead sources': 'लीड के सोर्स', 'Firm name': 'फ़र्म का नाम', 'Contact': 'संपर्क', 'City': 'शहर', 'Lost because': 'क्यों गई',
  'leads': 'लीड', 'won': 'मिलीं',
  /* accounting */
  'Bills': 'बिल', 'Receipts': 'रसीदें', 'Karigar Wages': 'कारीगर मज़दूरी', 'Reports': 'रिपोर्ट', 'Documents': 'डॉक्यूमेंट', 'To collect': 'वसूली बाकी',
  'Received · Dec': 'मिला · दिसंबर', 'Latest bills': 'नए बिल', 'Due': 'बाकी', 'Paid': 'चुकाया', 'Tax invoice': 'टैक्स बिल', 'Discount': 'छूट', 'Cash disc.': 'कैश छूट',
  'Taxable': 'टैक्सेबल', 'Save bill': 'बिल सेव करें', 'Party': 'पार्टी', 'Amount': 'रकम', 'Mode': 'तरीका', 'Cash': 'कैश', 'Cheque': 'चेक', 'Bank': 'बैंक', 'Reference': 'रेफ़रेंस',
  'Save payment': 'पेमेंट सेव करें', 'Total due': 'कुल बाकी', 'Over 45 days': '45 दिन से ज़्यादा', 'Folders': 'फ़ोल्डर', 'Saved on the server': 'सर्वर पर सेव',
  'Sales register': 'सेल्स रजिस्टर', 'GST summary': 'GST सारांश', 'Payment register': 'पेमेंट रजिस्टर', 'Udhari list': 'उधारी लिस्ट', 'Finished goods stock': 'तैयार माल स्टॉक',
  'Raw material stock': 'कच्चा माल स्टॉक', 'Season booking': 'सीज़न बुकिंग', 'Karigar wages': 'कारीगर मज़दूरी', 'Party list': 'पार्टी लिस्ट',
  /* digital, everyone */
  'SMM Calendar': 'सोशल मीडिया कैलेंडर', 'CEO Requests': 'CEO की माँग', 'CEO requests': 'CEO की माँग', 'Agency Bills': 'एजेंसी बिल', 'This week': 'इस हफ़्ते', 'Mark paid': 'चुकाया मार्क करें',
  'Mine': 'मेरे', 'Team': 'टीम', 'New task': 'नया काम', 'Give to': 'किसे दें', 'Section': 'सेक्शन',
  'Users & access': 'यूज़र और एक्सेस', 'Styles & price list': 'स्टाइल और रेट लिस्ट', 'Party-type rates': 'पार्टी के हिसाब से रेट', 'Custom fields': 'अपने फ़ील्ड',
  'Firm details': 'फ़र्म की जानकारी', 'Sign out': 'साइन आउट', 'Language': 'भाषा', 'CEO · Mangla Industries': 'CEO · मंगला इंडस्ट्रीज़', 'Upload photo': 'फ़ोटो लगाएँ', 'Change photo': 'फ़ोटो बदलें',
  'Login': 'लॉगिन', 'User ID': 'यूज़र ID', 'Password': 'पासवर्ड', 'Status': 'स्थिति', 'Access': 'एक्सेस', 'Staff left': 'स्टाफ़ छोड़ गया', 'Sign in': 'साइन इन', 'Staff app': 'स्टाफ़ ऐप',
  'Add field': 'फ़ील्ड जोड़ें', 'Name': 'नाम', 'Address': 'पता', 'Phone': 'फ़ोन',
  /* common */
  'Cancel': 'रद्द', 'Save': 'सेव', 'Add': 'जोड़ें', 'Search': 'खोजें', 'Share': 'शेयर', 'Choose style': 'स्टाइल चुनें', 'Choose date': 'तारीख चुनें',
  'pcs': 'पीस', 'boxes': 'डिब्बे', 'box': 'डिब्बा', 'pays in': 'पेमेंट', 'days': 'दिन', 'in stock': 'स्टॉक में', 'Need': 'चाहिए', 'have': 'है', 'minimum': 'कम से कम', 'Minimum': 'कम से कम',
  'parties': 'पार्टियाँ', 'Pieces back from Imran': 'इमरान से पीस वापस',
  'today': 'आज', 'sizes': 'साइज़', 'unpaid': 'बाकी', 'paid': 'चुकाया', 'orders': 'ऑर्डर', 'bill': 'बिल', 'rate': 'रेट', 'due': 'बाकी', 'catalogue': 'कैटलॉग', 'booking': 'बुकिंग',
  'fabric': 'कपड़ा', 'back': 'वापस', 'out': 'गए', 'rejected': 'रिजेक्ट', 'In-house': 'इन-हाउस', 'Phone call': 'फ़ोन कॉल', 'Facebook ad': 'Facebook ऐड', 'Trade fair': 'ट्रेड फ़ेयर',
  'Send reminders': 'रिमाइंडर भेजें', 'parties over 45 days': 'पार्टी 45 दिन से ज़्यादा', 'Send payment reminder': 'पेमेंट रिमाइंडर भेजें', 'Reminder sent today ✓': 'आज रिमाइंडर भेजा ✓', 'Payment reminder': 'पेमेंट रिमाइंडर', 'Send on WhatsApp': 'WhatsApp पर भेजें', 'Reminders sent today': 'आज रिमाइंडर भेजे', 'reminded': 'रिमाइंडर',
  'Send rate list': 'रेट लिस्ट भेजें', 'Rate lists to send': 'भेजने के लिए रेट लिस्ट', 'rate list': 'रेट लिस्ट', 'Send which rate list?': 'कौन सी रेट लिस्ट भेजें?', 'rates': 'रेट',
  'December target': 'दिसंबर का टारगेट', 'incentive': 'इंसेंटिव', 'Quality': 'क्वालिटी', 'Rejects at checking': 'चेकिंग में रिजेक्ट', 'rejects': 'रिजेक्ट', 'Last 3 months': 'पिछले 3 महीने', 'good work': 'अच्छा काम', 'give fewer lots / talk to unit': 'कम लॉट दें / बात करें',
  'Incentive = 1% of order value (sample).': 'इंसेंटिव = ऑर्डर का 1% (सैंपल)', 'Pieces with them now.': 'अभी उनके पास पीस', 'Incentive': 'इंसेंटिव',
  'March': 'मार्च', 'April': 'अप्रैल', 'May': 'मई', 'June': 'जून', 'December': 'दिसंबर', 'Users': 'यूज़र', 'Gents': 'जेंट्स', 'Ladies': 'लेडीज़', 'Kids': 'किड्स', 'Coats': 'कोट', 'Pants': 'पैंट',
};
const HI_KEYS = Object.keys(HI).sort((a, b) => b.length - a.length);
const HI_RE = new RegExp('(^|[^A-Za-z])(' + HI_KEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-z])', 'g');
const NO_TR = new Set(STYLES.map(s => s.label).concat(['Mangla Industries']));
let NAMES_RE = null;   /* people, parties, karigars, styles keep their own names */
function trText(t) {
  if (!NAMES_RE) { const n = [].concat(STYLES.map(s => s.label), typeof KARIGARS !== 'undefined' ? KARIGARS.map(k => k.name) : [], typeof PARTIES !== 'undefined' ? PARTIES.map(p => p.name) : [], typeof LEADS !== 'undefined' ? LEADS.map(l => l.name) : [], typeof SUP !== 'undefined' ? Object.values(SUP) : []).filter(x => x && x.length > 3).sort((a, b) => b.length - a.length); NAMES_RE = new RegExp(n.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g'); }
  const keep = []; t = t.replace(NAMES_RE, m => { keep.push(m); return '\u0001' + (keep.length - 1) + '\u0002'; });
  return t.replace(HI_RE, (m, pre, w) => pre + HI[w]).replace(/\u0001(\d+)\u0002/g, (m, i) => keep[+i]);
}
function tr(root) {
  if (LANG !== 'hi' || !root) return root;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest('.paper,.notr,script,style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const list = []; while (w.nextNode()) list.push(w.currentNode);
  list.forEach(n => { const v = n.nodeValue; if (!v.trim() || NO_TR.has(v.trim())) return; const t = trText(v); if (t !== v) n.nodeValue = t; });
  root.querySelectorAll && root.querySelectorAll('[placeholder]').forEach(e => { e.placeholder = trText(e.placeholder); });
  return root;
}
function setLang(l) { LANG = l; localStorage.setItem('mangla1.lang', l); document.documentElement.lang = l; location.reload(); }
