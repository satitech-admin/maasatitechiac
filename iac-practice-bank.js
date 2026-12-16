export const banks={
 "web": [
  [
   "HTML",
   "A registration label should focus its text box when tapped. What connects them?",
   "Matching label for and input id",
   "A shared class",
   "Matching placeholders",
   "A title on the form",
   "The for attribute targets a unique input ID."
  ],
  [
   "HTML",
   "A menu action opens a dialog without navigating. Which control works with keyboard input by default?",
   "button type=\"button\"",
   "span with an icon",
   "div with a click handler",
   "img with a title",
   "A native button supports Enter and Space."
  ],
  [
   "HTML",
   "A decorative image repeats nearby text. How should a screen reader handle it?",
   "Use alt=\"\"",
   "Use the filename as alt",
   "Repeat the heading in alt",
   "Remove alt altogether",
   "Empty alt marks decorative content for assistive technology."
  ],
  [
   "CSS",
   "Cards need two equal columns on wide screens. Which grid setting fits?",
   "grid-template-columns: repeat(2,minmax(0,1fr))",
   "grid-template-rows: 1fr 1fr",
   "grid-auto-flow: dense",
   "justify-items: stretch",
   "Column tracks determine horizontal allocation."
  ],
  [
   "CSS",
   "A 100% wide input plus padding exceeds its container. What keeps padding within its width?",
   "box-sizing: border-box",
   "position: relative",
   "overflow: visible",
   "box-sizing: content-box",
   "Border-box includes padding and borders in the declared width."
  ],
  [
   "CSS",
   "A photo must fill a fixed frame without distortion. Cropping is acceptable. Which value works?",
   "object-fit: cover",
   "object-fit: fill",
   "object-fit: contain",
   "object-fit: none",
   "Cover preserves aspect ratio and fills both dimensions."
  ],
  [
   "CSS",
   "A flex row must move excess buttons to the next line. What should change?",
   "flex-wrap: wrap",
   "flex-direction: row-reverse",
   "align-items: stretch",
   "justify-content: center",
   "Wrapping allows multiple lines when available space runs out."
  ],
  [
   "JavaScript",
   "A cart needs a new list of prices with tax applied, keeping the original list. Which method fits?",
   "map",
   "find",
   "some",
   "sort",
   "Map transforms each element into a new array."
  ],
  [
   "JavaScript",
   "A search should keep every product below ₹500. Which array method selects all matches?",
   "filter",
   "findIndex",
   "every",
   "includes",
   "Filter returns every element meeting the condition."
  ],
  [
   "JavaScript",
   "A form returns the string \"5\". What does \"5\" + 2 produce?",
   "\"52\"",
   "7",
   "NaN",
   "TypeError",
   "String addition concatenates here. Convert with Number before adding."
  ],
  [
   "JavaScript",
   "An async function returns 42. What does its caller receive immediately?",
   "A Promise",
   "42 directly",
   "A timer ID",
   "An iterator",
   "An async function wraps the result in a Promise."
  ],
  [
   "JavaScript",
   "A closure counts button taps. Where does it retain its counter between calls?",
   "The lexical environment of the enclosing function",
   "The HTTP cache",
   "The HTML parser",
   "A new argument on every call",
   "Closures retain access to variables in their defining scope."
  ],
  [
   "DOM",
   "A list receives new items after loading. How can one handler cover every item?",
   "Delegate clicks from the list container",
   "Bind only to the initial items",
   "Reload after each insertion",
   "Disable event bubbling",
   "Clicks bubble to the parent, where the target can be inspected."
  ],
  [
   "DOM",
   "A page must show the literal string <b>Hi</b>. Which property treats it as plain text?",
   "textContent",
   "innerHTML",
   "outerHTML",
   "innerHTML on a template",
   "textContent renders text without interpreting markup."
  ],
  [
   "DOM",
   "A filter form reloads the page before updating results. Which call stops normal form submission?",
   "event.preventDefault()",
   "event.stopPropagation()",
   "form.reset()",
   "window.focus()",
   "Preventing the default action cancels ordinary submission."
  ],
  [
   "Networking",
   "A fetch request receives HTTP 404. Which check identifies that response?",
   "response.ok is false",
   "The promise always rejects",
   "response.body is always null",
   "response.status equals 200",
   "Fetch can resolve on HTTP errors. Check status or ok."
  ],
  [
   "Networking",
   "The browser has a cached resource with an ETag. Which response says it is unchanged?",
   "304",
   "201",
   "404",
   "500",
   "304 lets the browser reuse its validated copy."
  ],
  [
   "Performance",
   "The page jumps as photos load. What helps reserve space?",
   "Provide intrinsic width and height",
   "Remove all sizes",
   "Make files larger",
   "Load fonts twice",
   "Image dimensions let the browser calculate aspect ratio before loading."
  ],
  [
   "Performance",
   "The search box calls an API after each keystroke. How can it wait until typing pauses?",
   "Debounce the handler",
   "Call the handler twice",
   "Use a synchronous request",
   "Refresh the page",
   "Debouncing restarts a delay each time input changes."
  ],
  [
   "Performance",
   "A long gallery contains images below the fold. What defers their initial downloads?",
   "loading=\"lazy\"",
   "fetchpriority=\"high\"",
   "loading=\"eager\"",
   "Preload every image",
   "Lazy loading delays offscreen requests until needed."
  ]
 ],
 "app": [
  [
   "Interface",
   "A button is too small to tap accurately. What improves usability?",
   "Increase its touch target",
   "Reduce its padding",
   "Hide its label",
   "Use a smaller font",
   "A larger target is easier to select."
  ],
  [
   "Interface",
   "The bottom button disappears behind the phone keyboard. What should the layout respect?",
   "Keyboard insets and scrollable content",
   "A fixed screen height",
   "An absolute bottom offset only",
   "A locked font scale",
   "Insets reflect the area covered by system UI."
  ],
  [
   "Interface",
   "An icon-only action is unclear to screen reader users. What should it include?",
   "An accessible action label",
   "A larger file name",
   "A random ID",
   "A background pattern",
   "Assistive technology uses labels to explain actions."
  ],
  [
   "Interface",
   "A screen must work across phone and tablet widths. What should determine the layout?",
   "Available space and constraints",
   "One fixed pixel width",
   "The phone brand",
   "The current battery level",
   "Responsive layouts adapt to space."
  ],
  [
   "Interface",
   "A colour change alone indicates an error. What would make it clearer?",
   "Add a text explanation near the field",
   "Use a second shade of red",
   "Hide the field",
   "Disable screen readers",
   "Text communicates meaning without relying on colour."
  ],
  [
   "State",
   "A cart total must update after removing an item. What should drive the total?",
   "Current cart items",
   "The original screenshot",
   "A hardcoded value",
   "A second independent counter",
   "Derived state prevents inconsistent totals."
  ],
  [
   "State",
   "A signup draft must survive screen rotation. Which strategy fits?",
   "Keep draft state outside the recreated view",
   "Store it only in a local render variable",
   "Clear inputs on rotation",
   "Recreate the account",
   "State holders can outlive a temporary view."
  ],
  [
   "State",
   "A user taps Pay twice while waiting. Which design reduces duplicate processing?",
   "Disable repeated taps and use an idempotency key",
   "Issue a new charge on every tap",
   "Clear the receipt",
   "Allow unlimited simultaneous requests",
   "An idempotency key lets the server recognise repeated requests."
  ],
  [
   "State",
   "A user goes back from product details. Where should the app return?",
   "The previous list and scroll position",
   "A blank page",
   "The signup screen",
   "The app store",
   "A navigation stack preserves the preceding context."
  ],
  [
   "Network",
   "A request is loading on a slow connection. Which UI is most useful?",
   "A progress indicator and cancellation where possible",
   "An empty page",
   "A success notification immediately",
   "A permanent disabled screen",
   "Loading feedback explains why content is pending."
  ],
  [
   "Network",
   "An offline student opens an already downloaded lesson. Where should it load from?",
   "Local storage or cache",
   "A fresh network request only",
   "A remote database only",
   "A push notification",
   "Previously stored content can be read without a connection."
  ],
  [
   "Network",
   "A search for a new term finishes before the previous request. How do you prevent stale results?",
   "Ignore older responses using request IDs",
   "Show whichever finishes last",
   "Combine unrelated results",
   "Clear every search",
   "A request identifier ties results to the latest query."
  ],
  [
   "Network",
   "A feed contains 50000 posts. How should the client fetch it?",
   "Load pages as needed",
   "Fetch all media at launch",
   "Repeat the first page forever",
   "Use one request per pixel",
   "Pagination limits network and memory use."
  ],
  [
   "Performance",
   "A list stutters because all items render at once. What helps?",
   "Virtualised list rendering",
   "Disable scrolling",
   "Render each item twice",
   "Increase all image sizes",
   "Virtualisation builds only the relevant rows."
  ],
  [
   "Performance",
   "Image processing freezes touch input. Where should expensive work run?",
   "A background worker",
   "Inside each UI render",
   "On the main UI thread synchronously",
   "In a layout callback",
   "Background work frees the UI thread for interactions."
  ],
  [
   "Performance",
   "A view keeps receiving events after closing. What should its cleanup do?",
   "Unsubscribe listeners",
   "Add more listeners",
   "Duplicate its state",
   "Keep references forever",
   "Removing listeners prevents unwanted callbacks and memory retention."
  ],
  [
   "Testing",
   "A function calculates tax from a price. Which test isolates this logic?",
   "Unit test",
   "App store release",
   "Screenshot review",
   "Manual installation",
   "Unit tests check a small piece of logic independently."
  ],
  [
   "Testing",
   "A team needs to test login through checkout on a device. Which test is best?",
   "End-to-end test",
   "A colour contrast check alone",
   "A syntax check alone",
   "A single calculator test",
   "An end-to-end test follows the complete user journey."
  ],
  [
   "Testing",
   "A new version crashes for some users. What rollout approach limits early impact?",
   "A staged release with monitoring",
   "Release to everyone immediately",
   "Disable crash reports",
   "Skip device testing",
   "Small initial groups allow early detection."
  ],
  [
   "Testing",
   "A camera permission is declined. What should the app offer?",
   "Explain the limitation and offer an alternative",
   "Ask repeatedly without context",
   "Crash the app",
   "Pretend the photo was saved",
   "A fallback lets the user continue without granting access."
  ]
 ],
 "ai": [
  [
   "Models",
   "An app predicts the sale price of a house. Which task is this?",
   "Regression",
   "Clustering",
   "Binary classification",
   "Tokenisation",
   "Price is a continuous numeric target."
  ],
  [
   "Models",
   "You have no customer labels and want groups with similar buying patterns. What fits?",
   "Clustering",
   "Supervised regression",
   "Named entity extraction",
   "Binary classification",
   "Clustering finds groups in unlabelled examples."
  ],
  [
   "Models",
   "A model identifies spam from examples labelled spam or genuine. Which approach is used?",
   "Supervised classification",
   "Unsupervised clustering",
   "Dimensionality reduction",
   "Random sampling",
   "The training targets are known categories."
  ],
  [
   "Models",
   "A system learns actions from rewards after each move. What is this called?",
   "Reinforcement learning",
   "Linear regression",
   "Tokenisation",
   "Data cleaning",
   "Rewards provide feedback on actions."
  ],
  [
   "Training",
   "Training accuracy is 99% but validation accuracy is 60%. What is the likely problem?",
   "Overfitting",
   "Perfect generalisation",
   "Too little training accuracy",
   "Balanced labels",
   "A large generalisation gap suggests fitting training-specific patterns."
  ],
  [
   "Training",
   "Both training and validation performance are poor for an overly simple model. What is likely?",
   "Underfitting",
   "Overfitting only",
   "Perfect calibration",
   "Target leakage",
   "A model with insufficient capacity can miss useful patterns."
  ],
  [
   "Training",
   "Which dataset is used to choose a learning rate without touching the final test set?",
   "Validation set",
   "Production logs only",
   "Test set",
   "Unlabelled archive",
   "Validation supports tuning while keeping final evaluation independent."
  ],
  [
   "Training",
   "A training loss jumps wildly with every update. Which adjustment is worth trying first?",
   "Reduce the learning rate",
   "Increase it by 100 times",
   "Remove validation",
   "Shuffle labels randomly",
   "Smaller steps can reduce overshooting."
  ],
  [
   "Training",
   "Images of the same object appear in training and testing. Why might the measured score be inflated?",
   "Data leakage",
   "Higher latency",
   "Loss of resolution",
   "Class weighting",
   "Near duplicates make held-out examples less independent."
  ],
  [
   "Metrics",
   "A classifier finds 8 of 10 actual positive cases. What is its recall?",
   "80%",
   "20%",
   "10%",
   "8%",
   "Recall divides true positives by actual positives."
  ],
  [
   "Metrics",
   "Of 20 items marked positive, 15 are correct. What is precision?",
   "75%",
   "25%",
   "15%",
   "5%",
   "Precision measures correct predictions among predicted positives."
  ],
  [
   "Metrics",
   "99% of examples are negative. A model always predicts negative. What is positive-class recall?",
   "0%",
   "99%",
   "100%",
   "1%",
   "It never identifies a positive case."
  ],
  [
   "Metrics",
   "What combines precision and recall using their harmonic mean?",
   "F1 score",
   "Mean squared error",
   "Accuracy",
   "R squared",
   "F1 balances the two measures through a harmonic mean."
  ],
  [
   "Language",
   "A support bot needs current company policies from documents. Which design supplies relevant excerpts at query time?",
   "Retrieval-augmented generation",
   "Higher temperature",
   "Random sampling of answers",
   "Longer output limit",
   "Retrieval provides source material relevant to the request."
  ],
  [
   "Language",
   "A model confidently provides an invented citation. What should you do?",
   "Verify it against the original publication",
   "Assume confidence proves accuracy",
   "Increase the font size",
   "Use it without checking",
   "Generated citations can be inaccurate."
  ],
  [
   "Language",
   "A chatbot needs consistent structured output. What helps most?",
   "Specify a schema and validate responses",
   "Request any format",
   "Increase randomness only",
   "Omit the required fields",
   "Explicit structure and validation improve reliability."
  ],
  [
   "Language",
   "A search tool needs to compare sentences by meaning. Which representation helps?",
   "Semantic embeddings",
   "Paragraph length alone",
   "File size",
   "Alphabetical position",
   "Embeddings can capture similarity in meaning."
  ],
  [
   "Deployment",
   "Live customer behaviour changes months after training. What should the team monitor?",
   "Input drift and prediction quality",
   "Only file names",
   "Only training duration",
   "Only screen resolution",
   "Changes in production data can degrade performance."
  ],
  [
   "Deployment",
   "One user group has much higher error rates. What evaluation reveals the gap?",
   "Compare metrics by relevant subgroup",
   "Only report overall accuracy",
   "Remove all test cases",
   "Increase the batch size",
   "Aggregated metrics can conceal unequal performance."
  ],
  [
   "Deployment",
   "A phone model is too large to run efficiently. Which technique can shrink its weights?",
   "Quantisation",
   "Increase numerical precision",
   "Double every layer",
   "Add more parameters",
   "Lower precision can reduce model size and computation."
  ]
 ],
 "data": [
  [
   "SQL",
   "A sales report needs total revenue per branch. How should the query combine rows?",
   "SUM(revenue) with GROUP BY branch",
   "ORDER BY branch alone",
   "SELECT DISTINCT revenue",
   "LIMIT 1",
   "Grouping creates a separate aggregate for each branch."
  ],
  [
   "SQL",
   "Which filter keeps only branches where the sum of sales exceeds 1000?",
   "HAVING SUM(sales) > 1000",
   "WHERE SUM(sales) > 1000",
   "ORDER BY sales",
   "LIMIT 1000",
   "HAVING evaluates grouped results."
  ],
  [
   "SQL",
   "Show every customer even when they have no order. Customers are on the left. Which join?",
   "LEFT JOIN",
   "INNER JOIN",
   "CROSS JOIN",
   "RIGHT JOIN",
   "A left join preserves unmatched rows from the left table."
  ],
  [
   "SQL",
   "A phone column has missing values. Which condition finds SQL nulls?",
   "phone IS NULL",
   "phone = NULL",
   "phone = 0",
   "phone = 'NULL'",
   "IS NULL tests for an absent value."
  ],
  [
   "SQL",
   "Ten rows include three null ages. What does COUNT(age) return?",
   "7",
   "10",
   "3",
   "0",
   "COUNT(column) skips null entries."
  ],
  [
   "Statistics",
   "One extreme salary pulls the mean upward. Which measure better describes the typical employee?",
   "Median",
   "Maximum",
   "Range",
   "Sum",
   "The median is the middle value and resists extreme magnitudes."
  ],
  [
   "Statistics",
   "Two features move together. What does correlation alone establish?",
   "An association",
   "A causal effect",
   "No confounding",
   "Identical units",
   "Other variables can explain the relationship."
  ],
  [
   "Statistics",
   "Most customers spend ₹200 but one spends ₹20000. What should happen before removing it?",
   "Check the original transaction",
   "Delete all large purchases",
   "Set it to zero",
   "Duplicate it",
   "An outlier can be genuine or a data error."
  ],
  [
   "Statistics",
   "A poll collects answers only from premium subscribers to represent all users. What is the issue?",
   "Selection bias",
   "Perfect random sampling",
   "High precision by definition",
   "Feature scaling",
   "Non-subscribers lack representation."
  ],
  [
   "Statistics",
   "Sales rise from 80 to 100. What is the relative increase?",
   "25%",
   "20%",
   "80%",
   "125%",
   "The increase of 20 is divided by the starting value of 80."
  ],
  [
   "Python",
   "A DataFrame needs the number of missing entries per column. Which expression fits?",
   "df.isna().sum()",
   "df.head()",
   "df.describe().max()",
   "df.shape",
   "The Boolean missing-value mask sums to counts."
  ],
  [
   "Python",
   "Exact repeated rows are accidental imports. Which method removes them?",
   "drop_duplicates()",
   "fillna()",
   "reset_index()",
   "sort_index()",
   "Duplicate removal compares rows and keeps a representative."
  ],
  [
   "Python",
   "Two frames share a customer_id column. How should records be matched by that key?",
   "merge on customer_id",
   "concat vertically",
   "sort both and assume order",
   "Replace both indexes with zeros",
   "A keyed merge matches rows by identity."
  ],
  [
   "Python",
   "A revenue column contains numeric strings. Which function converts them for arithmetic?",
   "pandas.to_numeric",
   "pandas.concat",
   "pandas.get_dummies",
   "pandas.isna",
   "Numeric conversion enables arithmetic instead of string concatenation."
  ],
  [
   "Charts",
   "A manager wants to inspect daily revenue trends over a year. Which chart is most suitable?",
   "Line chart",
   "Pie chart",
   "Word cloud",
   "Single gauge",
   "An ordered time axis reveals changes and trends."
  ],
  [
   "Charts",
   "You need to see the distribution of customer ages in intervals. Which chart fits?",
   "Histogram",
   "Pie chart",
   "Map",
   "Stacked area chart",
   "Histograms count observations in numeric bins."
  ],
  [
   "Charts",
   "Which chart can show the relationship between height and weight for individual observations?",
   "Scatter plot",
   "Pie chart",
   "Single bar",
   "Donut chart",
   "Each point carries a pair of numeric values."
  ],
  [
   "Validation",
   "A forecast predicts next month. How should the final test period be chosen?",
   "Hold out the latest dates",
   "Train on future dates",
   "Shuffle all dates without checking",
   "Use training error only",
   "A chronological holdout simulates forecasting future observations."
  ],
  [
   "Validation",
   "A scaler must be used in a model evaluation. Where should its parameters be fitted?",
   "Training data only",
   "Test data only",
   "Both splits together",
   "Future predictions",
   "Fitting on training data avoids information leakage."
  ],
  [
   "Validation",
   "A dashboard reports twice the expected total after a join. What should be checked first?",
   "Duplicate keys and join cardinality",
   "Chart colour",
   "Font size",
   "Decimal separators only",
   "Multiple matches can multiply rows and inflate totals."
  ]
 ]
};
