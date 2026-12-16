import accountStart from '../assets/trading/frames/v2-account.png';
import accountCode from '../assets/trading/frames/v2-code.png';
import identityChecklist from '../assets/trading/frames/v2-identity.png';
import idFront from '../assets/trading/frames/v2-front.png';
import idBack from '../assets/trading/frames/v2-back.png';
import selfie from '../assets/trading/frames/v2-selfie.png';
import recordsCheck from '../assets/trading/frames/v2-checking.png';
import accountDetails from '../assets/trading/frames/v2-details.png';
import accountReview from '../assets/trading/frames/v2-review.png';
import arabicReview from '../assets/trading/frames/v2-review-ar.png';
import holdings from '../assets/trading/frames/stock-holdings.png';
import searchDefault from '../assets/trading/frames/search-default.png';
import keyboard from '../assets/trading/frames/search-keyboard.png';
import searchLive from '../assets/trading/frames/search-live.png';
import offline from '../assets/trading/frames/search-offline.png';
import confirmBuy from '../assets/trading/frames/buy-confirm.png';
import confirmingBuy from '../assets/trading/frames/buy-confirming.png';
import demoPin from '../assets/trading/frames/identity-pin.png';
import purchaseSuccess from '../assets/trading/frames/buy-success.png';
import sellConfirm from '../assets/trading/frames/sell-confirm.png';
import withdrawConfirm from '../assets/trading/frames/withdraw-confirm.png';
import withdrawProcessing from '../assets/trading/frames/withdraw-processing.png';
import offlineInbox from '../assets/trading/frames/inbox-offline.png';
import alertPreferences from '../assets/trading/frames/alert-preferences.png';
import saleSuccess from '../assets/trading/frames/sell-success.png';
import notifications from '../assets/trading/frames/notifications.png';
import createAlert from '../assets/trading/frames/create-alert.png';
import triggeredAlert from '../assets/trading/frames/triggered-alert.png';
import orderHistory from '../assets/trading/frames/orders-filled.png';
import activity from '../assets/trading/frames/activity-history.png';
import marketsEn from '../assets/trading/frames/market.png';
import marketsAr from '../assets/trading/frames/market-ar.png';
import profile from '../assets/trading/frames/profile.png';
import pendingDeposit from '../assets/trading/frames/pendingDeposit.png';
import receivedDeposit from '../assets/trading/frames/receivedDeposit.png';
import failedDeposit from '../assets/trading/frames/failedDeposit.png';
import homefunded from '../assets/trading/frames/homefunded.png';
import cash from '../assets/trading/frames/cash.png';
import noMatches from '../assets/trading/frames/noMatches.png';
import stock from '../assets/trading/frames/stock.png';
import financials from '../assets/trading/frames/financials.png';
import dividends from '../assets/trading/frames/dividends.png';
import emptywatch from '../assets/trading/frames/emptywatch.png';
import portfolio from '../assets/trading/frames/portfolio.png';
import buyticket from '../assets/trading/frames/buyticket.png';
import amount from '../assets/trading/frames/amount.png';
import limitamount from '../assets/trading/frames/limitamount.png';
import sellticket from '../assets/trading/frames/sellticket.png';
import insufficient from '../assets/trading/frames/insufficient.png';
import oversell from '../assets/trading/frames/oversell.png';
import reviewOrder from '../assets/trading/frames/reviewOrder.png';
import buy from '../assets/trading/frames/buy.png';
import submitted from '../assets/trading/frames/submitted.png';
import partial from '../assets/trading/frames/partial.png';
import cancelRemainder from '../assets/trading/frames/cancelRemainder.png';
import filled from '../assets/trading/frames/filled.png';
import submittedAr from '../assets/trading/frames/submittedAr.png';

// Original Figma exports. Order receipts and deposit outcomes include alternative states.
export const tradingJourneys = [
  {
    id: 'account-access',
    nav: "Account access",
    title: "Open an account in four steps",
    lead: "The four steps take an applicant from phone verification through identity checks and personal details to a final account review.",
    rationale: "The identity step takes several screens. Keeping the four-step indicator in place lets applicants see where they are as they move between the checklist, camera and form.",
    items: [
      {
        image: accountStart,
        label: "1 · Create an account",
        title: "Offer two ways to start",
        caption: "The first step offers UAE PASS and a mobile-number route. Someone using their phone can see where the verification code will go before tapping Send code.",
        alt: "Create your account with UAE PASS, a UAE mobile number and Send code.",
      },
      {
        image: accountCode,
        label: "1 · Verify the mobile number",
        title: "Keep the phone number in view",
        caption: "The number stays above the six code boxes. Change lets someone correct it here, and the green message confirms when the code has filled automatically.",
        alt: "Account step showing a six-digit verification code and the auto-fill confirmation.",
      },
      {
        image: identityChecklist,
        label: "2 · Identity checklist",
        title: "Show what the scan involves",
        caption: "I grouped the front of the Emirates ID, its reverse and a selfie into one checklist. Each item has a status before the camera opens.",
        alt: "Verify your identity with three To-do items and Scan Emirates ID.",
      },
      {
        image: idFront,
        label: "2 · Scan the front",
        title: "Guide the document into position",
        caption: "Corner guides frame the front of the ID. Fit, steadiness and lighting each get their own check so the applicant knows what to adjust.",
        alt: "Camera screen for the front of an Emirates ID with three capture-quality indicators.",
      },
      {
        image: idBack,
        label: "2 · Scan the back",
        title: "Keep the second capture familiar",
        caption: "The reverse uses the same guides. The counter advances to 2/2, and the illustration shows which side to present.",
        alt: "Camera showing the reverse side, a 2/2 label and automatic capture guidance.",
      },
      {
        image: selfie,
        label: "2 · Take a selfie",
        title: "Make progress visible during the capture",
        caption: "The instruction asks the applicant to look straight at the camera. A ring fills around the face guide while the applicant holds still.",
        alt: "Selfie capture screen with an oval guide and visible progress.",
      },
      {
        image: recordsCheck,
        label: "2 · Check the captured ID",
        title: "Show what is still being checked",
        caption: "After capture, the two ID sides show Done and the selfie shows Matched. A separate message explains that the details are being checked against official records.",
        alt: "Identity list with completed capture states and an official-records check message.",
      },
      {
        image: accountDetails,
        label: "3 · Confirm personal details",
        title: "Carry verified details into the form",
        caption: "The screen shows the name and date of birth from the ID. The applicant supplies an email, employment status, income band and source of funds.",
        alt: "Details step with identity fields and selectable employment, income and funding options.",
      },
      {
        image: accountReview,
        label: "4 · Review and open",
        title: "Let applicants correct an earlier answer",
        caption: "Mobile, identity and personal details each have an Edit action. The six-digit sign-in PIN, Face ID choice and agreement sit together before opening the account.",
        alt: "Account review with three editable summaries, six PIN digits, Face ID and terms.",
      },
    ],
  },
  {
    id: 'funding',
    nav: "Deposits and cash",
    title: "Make it clear when cash is available",
    lead: "Reporting a transfer and receiving the money are two different moments. Showing the transfer amount as spendable too early would give the investor the wrong starting point.",
    rationale: "I kept the amount credited in the same position across the three deposit outcomes. The action below it changes with the state. Once money is available, Home explains how to start researching a first trade and Cash shows how much can be used.",
    items: [
      {
        image: pendingDeposit,
        label: "Pending deposit",
        title: "A transfer has been reported",
        caption: "The deposit record shows a transfer of AED 500 and AED 0 credited. An expected arrival time and Check status give the investor a reason to return.",
        alt: "Awaiting your transfer, with AED 0 credited so far and an expected net credit of AED 500.",
      },
      {
        image: receivedDeposit,
        label: "Received deposit",
        title: "The money is ready to use",
        caption: "The same transfer now shows AED 500 credited. The reference stays visible and View cash activity leads to the record.",
        alt: "Deposit received, with net cash credited of AED 500 and a credited timestamp.",
      },
      {
        image: failedDeposit,
        label: "Returned deposit",
        title: "Explain why the transfer failed",
        caption: "In this alternative outcome, the sender name does not match the investment account. The screen shows zero credited and explains how to retry from the investor’s own account.",
        alt: "Deposit could not be credited, with a sender-name mismatch, return record and Try again.",
      },
      {
        image: homefunded,
        label: "Funded home",
        title: "Give the first deposit a next step",
        caption: "Home pairs AED 1,500 of available cash with “No holdings”. Explore stocks takes someone with a funded account into research.",
        alt: "Funded Home with available cash, no holdings, Explore stocks and the two exchange indices.",
      },
      {
        image: cash,
        label: "Cash activity",
        title: "Separate buying power from withdrawals",
        caption: "Cash breaks the balance into available to invest, pending settlement and withdrawable amounts. A signed activity history helps explain changes.",
        alt: "Cash screen showing AED 1,500 available to invest, pending settlement, withdrawable cash and recent activity.",
      },
      {
        image: withdrawConfirm,
        label: "Confirm a withdrawal",
        title: "Show what will reach the bank",
        caption: "The identity sheet repeats AED 247.50, the amount reaching the bank after the transfer fee. The investor can use the fingerprint, switch to the demo PIN or cancel.",
        alt: "Withdrawal confirmation sheet with net proceeds to the bank of AED 247.50.",
      },
      {
        image: withdrawProcessing,
        label: "Withdrawal in progress",
        title: "Keep the amount visible while sending",
        caption: "The next frame acknowledges the request and keeps the same net amount on screen while the confirmation is in progress.",
        alt: "Sending withdrawal request with a progress indicator and the net bank amount.",
      },
    ],
  },
  {
    id: 'stock-research',
    nav: "Stock research",
    title: "Give each number a reference point",
    lead: "A share price, a company’s profit and the return on a personal portfolio answer different questions. The investor needs to know which one they are reading.",
    rationale: "I kept the symbol and exchange with the company, then gave each research tab a specific comparison. The portfolio uses a benchmark and a selected period so investors can read their own performance separately from the company’s results.",
    items: [
      {
        image: holdings,
        label: "Holdings on Home",
        title: "Recognise what you already own",
        caption: "Home pairs each company logo with its name, exchange, share count, holding value and total return. The insight below explains why banking accounts for 60% of this sample portfolio.",
        alt: "Scrolled Home showing FAB, Aldar, Emaar, DEWA and Emirates NBD holdings above the banking allocation insight.",
      },
      {
        image: searchDefault,
        label: "Start a stock search",
        title: "Give an empty search field a useful starting point",
        caption: "Recent searches bring familiar companies back within reach. Popular companies offer a starting point for someone who has yet to choose a ticker.",
        alt: "Stock search with recent searches, popular companies and their logos.",
      },
      {
        image: keyboard,
        label: "Type a company name",
        title: "Keep the match visible above the keyboard",
        caption: "Typing “Emirates” surfaces Emirates NBD with its symbol and exchange while the Latin keyboard stays open.",
        alt: "Search for Emirates with one ENBD live match above the on-screen keyboard.",
      },
      {
        image: searchLive,
        label: "Read a search result",
        title: "Confirm the listing before opening it",
        caption: "The result names Emirates NBD, identifies DFM and shows the sample quote beside its change.",
        alt: "Search result for Emirates NBD on DFM with its logo and price.",
      },
      {
        image: offline,
        label: "Search while offline",
        title: "Date the saved results",
        caption: "The offline notice gives the time of the last download and a retry action. Saved companies remain visible below it.",
        alt: "Offline search notice above cached UAE stock results.",
      },
      {
        image: noMatches,
        label: "Search recovery",
        title: "Help recover a mistyped symbol",
        caption: "The search retains “enbx”, explains that neither exchange returned a match, and offers ENBD as a correction.",
        alt: "No matches for enbx on ADX or DFM with a Try ENBD action.",
      },
      {
        image: stock,
        label: "Stock overview",
        title: "Attach a time and venue to the price",
        caption: "The DFM session and quote time appear above the price. Range controls change the horizon of the chart while Buy and Sell remain within reach.",
        alt: "ENBD detail with DFM open, AED 12.40 quote, timestamp, price history and range controls.",
      },
      {
        image: financials,
        label: "Financials",
        title: "Compare the same quarter a year apart",
        caption: "The two profit figures include the quarter and year. A short note explains why matching quarters helps account for seasonality.",
        alt: "ENBD financials comparing sample quarterly net profit for Q3 2026 and Q3 2025.",
      },
      {
        image: dividends,
        label: "Dividends",
        title: "Date the last cash payment",
        caption: "The tab separates the amount per share, the ex-dividend date and the payment date. It describes the payment as historical.",
        alt: "Dividend details with last cash dividend per share, ex-dividend date and payment date.",
      },
      {
        image: emptywatch,
        label: "Watchlist",
        title: "Make saving the first stock discoverable",
        caption: "An empty list explains what following a company does and offers Add stock, so someone can return to a company they are still considering.",
        alt: "Empty watchlist explaining saved companies with an Add stock action.",
      },
      {
        image: portfolio,
        label: "Portfolio performance",
        title: "Compare a portfolio with the market",
        caption: "The chart starts both series at 100 for the selected period. Its legend identifies the portfolio and UAE equity benchmark, with sector allocation underneath.",
        alt: "Portfolio with weekly performance, a labelled two-series benchmark chart and allocation by sector.",
      },
    ],
  },
  {
    id: 'order-entry',
    nav: "Buy and sell tickets",
    title: "Put the number directly below the company",
    lead: "“Buy ten shares” starts with a quantity. “Invest AED 124” starts with a budget. For a sale, the investor also needs to know how many shares they own.",
    rationale: "When I tested the ticket with friends and colleagues, the word “Direction” made people pause. They had already chosen Buy or Sell. They wanted to enter a number and understood what Edit would do. I moved the trade into the title, put Edit beside the number and showed the equivalent value before asking how to enter the order.",
    items: [
      {
        image: buyticket,
        label: "Buy by shares",
        title: "Start with a quantity",
        caption: "Ten shares at AED 12.40 are worth AED 124. The AED 2.50 fee brings the debit to AED 126.50, visible just above Place order.",
        alt: "Market buy ticket for ten ENBD shares and an estimated debit of AED 126.50.",
      },
      {
        image: amount,
        label: "Buy by amount",
        title: "Switch to a cash budget",
        caption: "Entering AED 124 shows the equivalent ten whole shares directly below the field. The total still includes the fee, so the buyer can see how much cash to have ready.",
        alt: "Market buy by amount with a share budget of AED 124 and estimated debit of AED 126.50.",
      },
      {
        image: limitamount,
        label: "Limit buy",
        title: "Add a price condition",
        caption: "Selecting Limit adds a price per share. The accompanying text explains that a limit order may remain unfilled.",
        alt: "Limit buy by amount with separate AED 124 budget and AED 12.40 limit price fields.",
      },
      {
        image: sellticket,
        label: "Sell by shares",
        title: "Name the proceeds of a sale",
        caption: "Sell ENBD names the action at the top. For the same ten shares, the fee comes out of AED 124, leaving AED 121.50 in estimated proceeds.",
        alt: "Market sell ticket for ten shares with AED 121.50 in estimated net proceeds.",
      },
      {
        image: insufficient,
        label: "Insufficient buying power",
        title: "State the cash shortfall",
        caption: "The warning sits below the editable quantity. The buyer can reduce the 130 shares or add the AED 114.50 shortfall. No money has moved.",
        alt: "Buying power is short notice with an AED 114.50 shortfall and review unavailable.",
      },
      {
        image: oversell,
        label: "Sell quantity check",
        title: "Show the available shares",
        caption: "The investor requested 120 shares and owns 100. The message supplies the usable quantity and sends them back to edit before any shares are reserved.",
        alt: "Sell check showing 120 shares requested and 100 shares owned, with Back to ticket.",
      },
    ],
  },
  {
    id: 'order-lifecycle',
    nav: "Review and execution",
    title: "Show what happened after the investor pressed Place order",
    lead: "A submitted order can remain open, fill in parts or fill in full. Each outcome changes a different part of the investor’s money or holdings.",
    rationale: "In the live buy flow, the investor approves the estimated debit and receives a purchase confirmation. The design file also covers a sale, a changed quote and orders that remain open or fill in parts. The receipts explain how much cash or stock has moved in each case.",
    items: [
      {
        image: reviewOrder,
        label: "Review the estimate",
        title: "Put fees inside the total",
        caption: "Ten shares at AED 12.40 come to AED 124. The ticket adds AED 2.50 in estimated fees and shows the AED 126.50 debit alongside the available cash.",
        alt: "Scrolled buy ticket showing ten shares, estimated fees, total debit and buying power.",
      },
      {
        image: confirmBuy,
        label: "Approve the buy",
        title: "Repeat the total at approval",
        caption: "The confirmation sheet keeps the estimated AED 126.50 debit beside the fingerprint action. The investor can also use the demo PIN or cancel.",
        alt: "Confirm it’s you sheet over the ENBD buy ticket with a fingerprint button and the estimated debit.",
      },
      {
        image: demoPin,
        label: "Use the demo PIN",
        title: "Offer another way to approve",
        caption: "The PIN route repeats the company, ten shares and estimated debit alongside the keypad. The prototype supplies a demo PIN for this step.",
        alt: "Simulated identity screen with a six-digit keypad and ENBD buy order summary.",
      },
      {
        image: confirmingBuy,
        label: "Order in progress",
        title: "Acknowledge the tap immediately",
        caption: "The fingerprint gives way to a progress indicator while the app places the demo order. The estimated debit remains visible.",
        alt: "Confirming sheet with a spinner and AED 126.50 above the order progress message.",
      },
      {
        image: purchaseSuccess,
        label: "Purchase successful",
        title: "Summarise the completed purchase",
        caption: "The success screen names ENBD, the ten shares and the estimated total debit. View order details and Back to Home give the investor two ways to continue.",
        alt: "Purchase successful confirmation for ten ENBD shares and AED 126.50 estimated debit.",
      },
      {
        image: sellConfirm,
        label: "Approve the sale",
        title: "Repeat the proceeds at the point of sale",
        caption: "For a sale of ten ENBD shares, the fingerprint sheet repeats the estimated AED 121.50 the investor will receive after fees.",
        alt: "Sell approval sheet with the net proceeds, fingerprint and demo PIN option.",
      },
      {
        image: saleSuccess,
        label: "Sale successful",
        title: "Use proceeds for a sale",
        caption: "The sell version names the ten shares sold and shows estimated net proceeds. This makes the direction of the money clear even when the success animation looks familiar.",
        alt: "Sale successful confirmation for ten ENBD shares and AED 121.50 estimated net proceeds.",
      },
      {
        image: buy,
        label: "Quote change",
        title: "Ask again when the quote moves",
        caption: "The estimate rises from AED 126.50 to AED 129.50. The old and new figures appear together and the investor can accept the change or cancel.",
        alt: "Price moved screen comparing both quotes and estimated totals with Accept new total and Cancel.",
      },
      {
        image: submitted,
        label: "Open order",
        title: "Distinguish a reservation from a purchase",
        caption: "The receipt says no shares have executed. It identifies AED 126.50 as reserved and explains when the open order ends.",
        alt: "Open order receipt showing cash still reserved and a written explanation of expiry.",
      },
      {
        image: partial,
        label: "Partial fill",
        title: "Account for both portions",
        caption: "Six of ten shares have filled. The receipt separates AED 75.90 already spent from AED 50.60 still reserved for the four outstanding shares.",
        alt: "Partial receipt showing six filled, four remaining, money spent and funds still reserved.",
      },
      {
        image: cancelRemainder,
        label: "Cancel the remainder",
        title: "Limit cancellation to what is still open",
        caption: "The confirmation asks specifically about the last four shares. The six-share execution remains visible beside the option to keep the order.",
        alt: "Cancel the last four shares confirmation with six already filled and a Keep order action.",
      },
      {
        image: filled,
        label: "Filled order",
        title: "Close the loop on cost and ownership",
        caption: "The completed receipt records ten filled shares, the average fill price, fees and total spent. It tells the investor the shares are now in their portfolio.",
        alt: "Filled order with ten shares, average fill price of AED 12.40, AED 2.50 fees and total spent of AED 126.50.",
      },
    ],
  },
  {
    id: 'alerts-and-account',
    nav: 'Alerts, history and profile',
    title: 'Follow a trade after leaving the ticket',
    lead: 'A price alert, an execution notice and a cash movement each answer a different question.',
    rationale: 'I gave each event a destination. The inbox records what changed, the order list shows the execution, and activity history explains the effect on cash.',
    items: [
      {
        image: notifications,
        label: "Notifications inbox",
        title: "Distinguish an order placed from an order filled",
        caption: "Each notification pairs a timestamp with a written status. The two ENBD messages show when an order reached the exchange and when it executed.",
        alt: "Notifications inbox with withdrawal requested, order placed, order filled, deposit received and account approved.",
      },
      {
        image: createAlert,
        label: "Create a price alert",
        title: "Define what should trigger a notification",
        caption: "An investor selects a price above, a price below or a percentage move, enters a target and chooses push or email delivery.",
        alt: "Create alert for Emirates NBD with price condition, trigger value and delivery channels.",
      },
      {
        image: triggeredAlert,
        label: "Triggered price alert",
        title: "Explain why the alert arrived",
        caption: "The alert records when the target was crossed and shows the current price separately. View stock returns the investor to the quote.",
        alt: "Triggered ENBD price alert showing the crossed threshold and the current quote.",
      },
      {
        image: offlineInbox,
        label: "Offline notifications",
        title: "Date the last saved update",
        caption: "The inbox keeps earlier notices readable and gives the last sync time. Try connection lets an investor check for newer activity.",
        alt: "Offline inbox with its last sync time, saved notifications and Try connection.",
      },
      {
        image: alertPreferences,
        label: "Notification preferences",
        title: "Give delivery choices a home",
        caption: "The inbox leads to preferences, where the investor can review which types of updates they receive and how they arrive.",
        alt: "Notification preferences for the Trading app in dark mode.",
      },
      {
        image: orderHistory,
        label: "Filled orders",
        title: "Distinguish the buy and sell receipts",
        caption: "The Filled tab lists both sides of the sample ENBD trade. Each record gives the quantity, execution price and time.",
        alt: "Orders filtered to Filled, showing a buy and a sell of ten Emirates NBD shares.",
      },
      {
        image: activity,
        label: "Activity history",
        title: "Trace a change in cash back to the event",
        caption: "Buys, sales, deposits and dividends appear together with signed amounts. Filters narrow the list when someone needs a particular transaction.",
        alt: "Activity history with signed cash movements and trade, cash and dividend filters.",
      },
      {
        image: profile,
        label: "Profile and settings",
        title: "Keep account controls together",
        caption: "The verified profile sits above the masked account number. Security, documents, activity history and linked banks are accessible from the same page.",
        alt: "Draj’s verified profile with a blue shield banner, masked account number and account settings.",
      },
    ],
  },
];

export const bilingualScreens = [
  {
    image: marketsEn,
    label: "Markets in English",
    title: "Give the chart an exchange and a time",
    caption: "The ADX selection, market-open state and quote time sit above the FTSE ADX General chart. The Top movers list below shows each company’s price and daily change.",
    alt: "English ADX Markets screen with the FTSE ADX General index and top movers.",
  },
  {
    image: marketsAr,
    label: "Markets in Arabic",
    title: "Preserve meaning across reading directions",
    caption: "The Arabic layout mirrors the exchange switch and headings. The index value, time range and exchange code remain easy to locate.",
    alt: "Arabic ADX Markets screen showing the same index, chart and top movers in a right-to-left layout.",
  },
  {
    image: arabicReview,
    label: "Account review in Arabic",
    title: "Keep the review sequence consistent",
    caption: "The applicant can revisit mobile, identity and personal details from the Arabic summary. The six PIN positions and final agreement remain visible together.",
    alt: "Arabic step-four review with editable summaries, PIN, Face ID and agreement.",
  },
  {
    image: submittedAr,
    label: "Order receipt in Arabic",
    title: "Keep numbers legible in a right-to-left receipt",
    caption: "The Arabic receipt spells out the open status alongside the reserved AED 126.50. ENBD and DFM are still legible as Latin identifiers.",
    alt: "Arabic open order receipt with a reserved amount of AED 126.50 and ENBD and DFM identifiers.",
  },
];

export const galleryGroups = [
  ...tradingJourneys.map(({ nav, items }) => ({ name: nav, items })),
  { name: 'English and Arabic', items: bilingualScreens },
];

export const tradingGallery = galleryGroups.flatMap(group => group.items);
