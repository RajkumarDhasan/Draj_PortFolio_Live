import accountDark from '../assets/trading/frames/accountDark.png';
import pinDark from '../assets/trading/frames/pinDark.png';
import verify from '../assets/trading/frames/verify.png';
import submittedApplication from '../assets/trading/frames/submittedApplication.png';
import signin from '../assets/trading/frames/signin.png';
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
import marketEmptyEn from '../assets/trading/frames/marketEmptyEn.png';
import marketempty from '../assets/trading/frames/marketempty.png';
import submittedAr from '../assets/trading/frames/submittedAr.png';
import account from '../assets/trading/frames/account.png';
import pin from '../assets/trading/frames/pin.png';

// Original Figma exports. Order receipts and deposit outcomes include alternative states.
export const tradingJourneys = [
  {
    id: 'account-access',
    nav: "Account access",
    title: "Show what it takes to open an account",
    lead: "Someone starting an application needs to know what to prepare. Someone returning to an account needs a short way back in.",
    rationale: "I separated contact details, the PIN and identity checks. Before the document scan, I set expectations about time, the selfie and the remaining steps. A submitted application gets its own status screen because funding only opens after approval.",
    items: [
      {
        image: accountDark,
        label: "Create an account",
        title: "Explain why each detail is needed",
        caption: "The form explains that the mobile number is used for sign-in codes and recovery, and email is used for statements and trade confirmations.",
        alt: "Dark sign-up form with UAE mobile number, email address and Send code.",
      },
      {
        image: pinDark,
        label: "Set a PIN",
        title: "Give the PIN its own step",
        caption: "Two fields let the applicant choose and confirm the four digits they will use to unlock the account and confirm sensitive actions.",
        alt: "Secure account with New PIN, Confirm PIN and Save PIN.",
      },
      {
        image: verify,
        label: "Identity verification",
        title: "Prepare the applicant for the scan",
        caption: "The opening step asks for an original document, mentions the selfie and estimates five minutes. Save and finish later gives the applicant a way to leave and return.",
        alt: "Step one of five with an identity checklist, Scan Emirates ID and Save and finish later.",
      },
      {
        image: submittedApplication,
        label: "Application submitted",
        title: "Explain what submission unlocks",
        caption: "The status confirms receipt, says funding and trading open after approval, and offers a way to track the application.",
        alt: "Application submitted notice with a Track application button.",
      },
      {
        image: signin,
        label: "Return to the account",
        title: "Keep recovery beside sign-in",
        caption: "Returning investors can enter a mobile number and PIN, use biometrics or recover their credentials from the same screen.",
        alt: "Dark login form with mobile number, PIN, biometrics and credential recovery.",
      },
      {
        image: profile,
        label: "Account settings",
        title: "Make ongoing account tasks easy to find",
        caption: "Verification status sits above security, activity history and documents. The account number stays masked on the overview.",
        alt: "Profile with verified identity, a masked account number and links to security and documents.",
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
    title: "Let investors check the trade they mean to make",
    lead: "“Buy ten shares” starts with a quantity. “Invest AED 124” starts with a budget. For a sale, the investor also needs to know how many shares they own.",
    rationale: "I kept direction, order type and entry unit in the same order as the ticket changed. The estimate explains the money impact. If review is unavailable, a message states exactly which condition the investor can change.",
    items: [
      {
        image: buyticket,
        label: "Buy by shares",
        title: "Start with a quantity",
        caption: "The sample market buy is ten shares. The estimate below shows AED 126.50 as the total debit, so the investor can check the cost before continuing.",
        alt: "Market buy ticket for ten ENBD shares and an estimated debit of AED 126.50.",
      },
      {
        image: amount,
        label: "Buy by amount",
        title: "Switch to a cash budget",
        caption: "Amount changes the input to Share budget. The ticket explains whole-share rounding and shows the estimated debit separately from the AED 124 budget.",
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
        caption: "The Sell selection keeps the same stock and quantity in view. The estimate changes to net proceeds, showing what the investor expects to receive.",
        alt: "Market sell ticket for ten shares with AED 121.50 in estimated net proceeds.",
      },
      {
        image: insufficient,
        label: "Insufficient buying power",
        title: "State the cash shortfall",
        caption: "The ticket gives the AED 114.50 shortfall, explains that cash has not moved, and offers Add money or a reduction in order size before review.",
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
    rationale: "I designed receipts around three questions. How many shares have executed? How much cash is still reserved? What can the investor still change? These screens show the review and several possible outcomes for the sample order.",
    items: [
      {
        image: reviewOrder,
        label: "Review the estimate",
        title: "Put fees inside the total",
        caption: "Ten shares at AED 12.40 come to AED 124. The review adds the broker and exchange fees to show the AED 126.50 debit above Place order and Edit.",
        alt: "Review order showing ten shares, share value, two fees and the estimated total debit.",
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
];

export const bilingualScreens = [
  {
    image: marketEmptyEn,
    label: "Markets in English",
    title: "Keep the exchange selection visible",
    caption: "With ADX selected, the empty result suggests switching exchange or checking again. Search and Try again remain available.",
    alt: "English Markets empty state with ADX selected, DFM available and Try again.",
  },
  {
    image: marketempty,
    label: "Markets in Arabic",
    title: "Mirror the task in Arabic",
    caption: "ADX moves to the right side of the switch and the message reads from the right. The exchange symbols remain recognizable while the tab order follows the language.",
    alt: "Arabic Markets empty state with ADX selected on the right, search and a retry action.",
  },
  {
    image: submittedAr,
    label: "Order receipt in Arabic",
    title: "Keep numbers legible in a right-to-left receipt",
    caption: "The Arabic receipt spells out the open status alongside the reserved AED 126.50. ENBD and DFM are still legible as Latin identifiers.",
    alt: "Arabic open order receipt with a reserved amount of AED 126.50 and ENBD and DFM identifiers.",
  },
];

const lightScreens = [
  {
    image: account,
    label: "Create an account in light mode",
    title: "Explain the contact details",
    caption: "The mobile number is used for verification and recovery. Email is used for statements and trade confirmations.",
    alt: "Light sign-up form with mobile number, email address and Send code.",
  },
  {
    image: pin,
    label: "Choose a PIN in light mode",
    title: "Confirm the new PIN",
    caption: "The light version retains the two four-digit PIN fields and a single Save PIN action.",
    alt: "Light Secure account screen with new and confirm PIN fields.",
  },
];

export const galleryGroups = [
  ...tradingJourneys.map(({ nav, items }) => ({ name: nav, items })),
  { name: 'English and Arabic', items: bilingualScreens },
  { name: 'Light mode', items: lightScreens },
];

export const tradingGallery = galleryGroups.flatMap(group => group.items);
