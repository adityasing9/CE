# Boundary Lab

**[Open the live app](https://boundary-lab-pi.vercel.app/)** · BAI503 Machine Learning · Module 1

Step through **Candidate Elimination** and **Find-S** one training example at a time. See which parts of a hypothesis change, then switch to exam mode to predict the next update yourself.

| Algorithm | Simulator | Worked problems | Practice | Exam mode |
| --- | --- | --- | --- | --- |
| Candidate Elimination | [Vehicles](https://boundary-lab-pi.vercel.app/) | [View solutions](https://boundary-lab-pi.vercel.app/#worked) | [Quiz](https://boundary-lab-pi.vercel.app/#practice) | [Calculate S and G](https://boundary-lab-pi.vercel.app/#exam) |
| Find-S | [Hiring](https://boundary-lab-pi.vercel.app/#find-s) | [View solutions](https://boundary-lab-pi.vercel.app/#find-s-worked) | [Quiz](https://boundary-lab-pi.vercel.app/#find-s-practice) | [Calculate S](https://boundary-lab-pi.vercel.app/#find-s-exam) |

## Try a negative example

1. Open the [vehicle simulator](https://boundary-lab-pi.vercel.app/) and select **example 2**, the green Toyota labelled negative.
2. Notice that **S** stays unchanged. The first positive example required a Honda, so S already rejects this Toyota.
3. Look at **G**. The initial all-`?` rule accepts the Toyota, so it splits into four rules. Each rules out the Toyota by requiring one value from the positive example — Honda, Blue, 1980 or Economy.
4. Compare this with [Find-S](https://boundary-lab-pi.vercel.app/#find-s). Select **example 2** in the hiring dataset. Find-S skips negative examples entirely.

**S** is the most specific boundary. **G** contains the most general consistent rules. A `?` matches any value, `Ø` means no value matches, and `∅` means no consistent rule remains.

## Study and self-test

- **Simulator** — Add, edit or delete rows, change labels, and move through the dataset in either direction. Reset rewinds the algorithm and keeps your edits.
- **Worked problems** — Follow the BAI503 previous-year questions below. Additional exercises are labelled as original practice.
- **Practice** — Answer short questions and get an explanation immediately.
- **Exam mode** — Start from the previous hypothesis and submit your update. Each correct boundary earns one point on the first attempt. Retry as often as needed. Candidate Elimination accepts G rules in any order.

| BAI503 question | Marks | Topic |
| --- | ---: | --- |
| [Q1(b)](https://boundary-lab-pi.vercel.app/#find-s-worked) | 5 | Limitations of Find-S |
| [Q1(c)](https://boundary-lab-pi.vercel.app/#worked) | 10 | Candidate Elimination for vehicle classification |
| [Q2(c)](https://boundary-lab-pi.vercel.app/#find-s-worked) | 10 | Find-S for positive hiring decisions |

The app runs in your browser without a login. Reloading clears custom rows, answers and scores.

## Run locally

The site uses plain HTML, CSS and JavaScript. No dependency installation or build step is required.

```sh
git clone https://github.com/adityasing9/CE.git
cd CE
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost:8000](http://localhost:8000). Use `python3` or `py` if that is how you launch Python 3.

## Run the tests

From the repository root, use Node.js 20 or newer.

```sh
node test.js
node find-test.js
```

The Candidate Elimination suite compares S and G against all consistent rules across 37,449 small-domain sequences. It also checks the vehicle problem, conflicting labels and exam grading. The Find-S suite checks 3,906 sequences against the values shared by their positive examples.

## Deploy

[vercel.json](./vercel.json) sets the output directory to [dist](./dist). The [live Vercel site](https://boundary-lab-pi.vercel.app/) was deployed directly. To enable automatic deployments on push, link this repository to the Vercel project and select `main` as the production branch.
