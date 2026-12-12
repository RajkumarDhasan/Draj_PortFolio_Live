import homefunded from '../assets/trading/frames/homefunded.png';
import account from '../assets/trading/frames/account.png';
import pin from '../assets/trading/frames/pin.png';
import signin from '../assets/trading/frames/signin.png';
import marketempty from '../assets/trading/frames/marketempty.png';
import stock from '../assets/trading/frames/stock.png';
import emptywatch from '../assets/trading/frames/emptywatch.png';
import portfolio from '../assets/trading/frames/portfolio.png';
import buyticket from '../assets/trading/frames/buyticket.png';
import sellticket from '../assets/trading/frames/sellticket.png';
import buy from '../assets/trading/frames/buy.png';
import submitted from '../assets/trading/frames/submitted.png';
import cash from '../assets/trading/frames/cash.png';
import profile from '../assets/trading/frames/profile.png';

// Original 440 × 956 artboards from the dark prototype and All Screens pages.
export const tradingGallery = [
  { image: homefunded, label: "Funded home", title: "Where can I start?", caption: "Cash, holdings and the two local exchanges have distinct places on Home. For someone with a first deposit and no positions, the next step is to explore stocks." },
  { image: account, label: "Create an account", title: "Start with one contact method", caption: "The sign-up screen lets a visitor choose a UAE mobile number or email. The explanation sits above both fields so the reason for sharing contact details is visible." },
  { image: pin, label: "Set a PIN", title: "Protect the next visit", caption: "After verification, the user enters and confirms a private PIN. I kept this decision on its own screen." },
  { image: signin, label: "Welcome back", title: "Return to an existing account", caption: "Mobile number and PIN lead the returning journey. Biometrics and account recovery are available from the same screen." },
  { image: marketempty, label: "Markets in Arabic", title: "Keep the exchange in view", caption: "The user can switch between ADX and DFM. In this Arabic empty state, the selected exchange stays visible beside the search entry and retry action." },
  { image: stock, label: "Stock detail", title: "Read the price in context", caption: "ENBD’s detail screen pairs the DFM session with the quote. Range controls sit below price history, above the investment actions." },
  { image: emptywatch, label: "Watchlist", title: "Make the first save obvious", caption: "An empty watchlist explains what saving a company does and gives the visitor one action to get started." },
  { image: portfolio, label: "Portfolio", title: "Separate value from performance", caption: "The account value is the headline. A separate performance chart compares the portfolio against a benchmark, with allocation below." },
  { image: buyticket, label: "Buy ticket", title: "Make the order choices explicit", caption: "Buy or sell, market or limit, and shares or amount each have a separate control. The estimate sits above Place order." },
  { image: sellticket, label: "Sell ticket", title: "Keep the instrument in context", caption: "The Sell ticket retains the company, exchange and quote while selecting Sell. The estimate identifies the credit from the sale." },
  { image: buy, label: "Price change", title: "Ask again when the quote moves", caption: "The quote changes between review and submission. The screen shows the old and new prices, the fee and the revised total, with actions to accept or cancel." },
  { image: submitted, label: "Order receipt", title: "Explain what submission means", caption: "The receipt shows an open order, the reserved cash and its expiry. A visitor can see that execution is still pending." },
  { image: cash, label: "Cash activity", title: "Tell available cash from pending money", caption: "Available cash leads, followed by a breakdown of funds and a filterable activity history for dividends, deposits and withdrawals." },
  { image: profile, label: "Profile", title: "Put account tasks within reach", caption: "Account details, security, activity history and documents sit together. The account number is masked on the summary screen." },
];
