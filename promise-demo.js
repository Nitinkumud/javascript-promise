// ============================================================
//  JavaScript Promises – Live Demo Examples
//  Open in browser console or run with Node.js
// ============================================================

// ── 1. Basic Promise ─────────────────────────────────────────
console.log('--- 1. Basic Promise ---');

const basicPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success) resolve('✅ Promise resolved!');
  else         reject(new Error('❌ Promise rejected'));
});

basicPromise
  .then(value => console.log(value))
  .catch(err  => console.error(err.message));


// ── 2. setTimeout wrapped in a Promise ───────────────────────
console.log('--- 2. Delay with Promise ---');

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

delay(1000).then(() => console.log('⏱️  1 second later...'));


// ── 3. Promise states demo ────────────────────────────────────
console.log('--- 3. Promise states ---');

const pending   = new Promise(() => {});                       // stays pending
const fulfilled = Promise.resolve('fulfilled value');
const rejected  = Promise.reject(new Error('rejected reason'));

rejected.catch(() => {}); // prevent unhandled rejection warning

console.log('pending:',   pending);    // Promise { <pending> }
console.log('fulfilled:', fulfilled);  // Promise { 'fulfilled value' }
console.log('rejected:',  rejected);   // Promise { <rejected> }


// ── 4. Promise chaining ───────────────────────────────────────
console.log('--- 4. Promise chaining ---');

Promise.resolve(2)
  .then(n => n * 3)      // returns 6
  .then(n => n + 10)     // returns 16
  .then(n => console.log('Chain result:', n))  // 16
  .catch(err => console.error(err));


// ── 5. Error propagation in chain ────────────────────────────
console.log('--- 5. Error propagation ---');

Promise.resolve('start')
  .then(val => {
    console.log('Step 1:', val);
    throw new Error('something broke at step 2');
  })
  .then(val => console.log('Step 2:', val))  // SKIPPED
  .then(val => console.log('Step 3:', val))  // SKIPPED
  .catch(err => console.error('Caught at catch:', err.message))
  .then(()  => console.log('Step 4: continues after catch'));  // runs


// ── 6. fetch() with Promise chain ────────────────────────────
console.log('--- 6. fetch with Promise chain ---');

fetch('https://jsonplaceholder.typicode.com/users/1')
  .then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then(user  => console.log('User:', user.name, '|', user.email))
  .catch(err  => console.error('Fetch failed:', err.message))
  .finally(() => console.log('Fetch complete'));


// ── 7. async / await version of above ────────────────────────
console.log('--- 7. async/await ---');

async function fetchUser(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const user = await response.json();
    console.log('async/await user:', user.name);
    return user;
  } catch (err) {
    console.error('Error:', err.message);
  }
}

fetchUser(2);


// ── 8. Promise.all – parallel requests ───────────────────────
console.log('--- 8. Promise.all ---');

const BASE = 'https://jsonplaceholder.typicode.com';

Promise.all([
  fetch(`${BASE}/users/1`).then(r => r.json()),
  fetch(`${BASE}/posts/1`).then(r => r.json()),
  fetch(`${BASE}/todos/1`).then(r => r.json()),
]).then(([user, post, todo]) => {
  console.log('Promise.all results:');
  console.log('  User:', user.name);
  console.log('  Post:', post.title);
  console.log('  Todo:', todo.title, '| done:', todo.completed);
}).catch(err => console.error('Promise.all failed:', err.message));


// ── 9. Promise.allSettled – handle partial failures ───────────
console.log('--- 9. Promise.allSettled ---');

const promises = [
  Promise.resolve('First success'),
  Promise.reject(new Error('Second failed')),
  Promise.resolve('Third success'),
];

Promise.allSettled(promises).then(results => {
  results.forEach((r, i) => {
    if (r.status === 'fulfilled')
      console.log(`Result ${i + 1}: ✅`, r.value);
    else
      console.log(`Result ${i + 1}: ❌`, r.reason.message);
  });
});


// ── 10. Promise.race – timeout pattern ───────────────────────
console.log('--- 10. Promise.race (timeout) ---');

function withTimeout(promise, ms) {
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms)
  );
  return Promise.race([promise, timeoutPromise]);
}

const slowFetch = new Promise(resolve => setTimeout(() => resolve('slow data'), 3000));

withTimeout(slowFetch, 1500)
  .then(data => console.log('Got data:', data))
  .catch(err => console.error('Race result:', err.message));  // times out


// ── 11. Promise.any – first success wins ─────────────────────
console.log('--- 11. Promise.any ---');

Promise.any([
  Promise.reject(new Error('mirror 1 down')),
  delay(500).then(() => 'mirror 2 data'),
  delay(200).then(() => 'mirror 3 data'),
]).then(first => console.log('First success:', first))  // mirror 3 data
  .catch(err  => console.error('All failed:', err));


// ── 12. Sequential vs Parallel await ────────────────────────
console.log('--- 12. Sequential vs Parallel ---');

async function sequential() {
  console.time('sequential');
  const a = await delay(300); // waits 300ms
  const b = await delay(300); // waits another 300ms
  console.timeEnd('sequential'); // ~600ms
}

async function parallel() {
  console.time('parallel');
  const [a, b] = await Promise.all([delay(300), delay(300)]);
  console.timeEnd('parallel'); // ~300ms
}

sequential();
parallel();


// ── 13. Real-world: GitHub user profile ──────────────────────
async function getGitHubUser(username) {
  const response = await fetch(`https://api.github.com/users/${username}`);
  if (!response.ok) throw new Error(`User "${username}" not found`);
  return response.json();
}

async function showGitHubProfile(username) {
  try {
    const user = await getGitHubUser(username);
    console.log(`
👤 Name:       ${user.name}
🐙 Login:      ${user.login}
📦 Repos:      ${user.public_repos}
👥 Followers:  ${user.followers}
🔗 Profile:    ${user.html_url}
    `.trim());
  } catch (err) {
    console.error('GitHub lookup failed:', err.message);
  }
}

showGitHubProfile('torvalds');


// ── 14. Unhandled rejection guard ────────────────────────────
// (paste in browser console to see it in action)
/*
window.addEventListener('unhandledrejection', event => {
  console.warn('Unhandled Promise Rejection:', event.reason);
});

Promise.reject(new Error('I have no catch handler!'));
*/
