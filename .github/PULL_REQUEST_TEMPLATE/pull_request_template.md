<!-- 
Thank you for contributing to CuboSapiens! 
Please review the contribution guidelines (CONTRIBUTING.md) before submitting your PR.
-->

# 🚀 Pull Request Template

## 📌 Related Issue
<!--
Please link the issue that this PR resolves or is related to.
Example: Fixes #45 or Refers to #12
-->
Fixes / Refers to: #

---

## 📝 Description
<!--
Describe the changes you made in detail. 
- What was the problem/goal?
- How did you resolve/implement it?
- List any technical design decisions made.
-->

---

## 🛠️ Type of Change
<!-- Please check the boxes that apply (e.g. [x]) -->
- [ ] **New Tool / Game Addition** (e.g. standalone app inside `/Applications`)
- [ ] **Bug Fix** (non-breaking change which fixes an issue)
- [ ] **Feature Addition / Enhancement** (non-breaking change which adds or improves functionality)
- [ ] **Performance Improvement** (optimization with no functional changes)
- [ ] **Refactoring** (code structure improvements, cleanup, or optimizations)
- [ ] **Documentation Update** (updates to Markdown files, blogs, or guides)

---

## 🧪 Testing Instructions
<!--
Describe step-by-step how a reviewer can test your changes locally.
Example:
1. Run `npm install && npm run dev`
2. Navigate to /tools/my-new-tool
3. Verify that X happens when Y is clicked
-->

---

## ✅ Testing Results
<!--
Describe the results of your local testing:
- Did npm run build complete without errors?
- Did you test on mobile / tablet / desktop?
- Were there any console errors?
-->

---

## ✅ Checklist
<!-- Please check all boxes that apply before submitting. -->
- [ ] **Target Branch**: My PR targets the **`dev`** branch (PRs to `main` will be closed).
- [ ] **Local Verification**: I have run the workspace locally and verified that **`npm run build`** succeeds cleanly with no TypeScript, webpack, or compiler errors.
- [ ] **Zero Console Errors**: I have tested the changes in the browser and confirmed there are no console warnings or errors.
- [ ] **Responsive Design**: I have tested and verified that my changes are fully responsive and work seamlessly on mobile, tablet, and desktop screens.
- [ ] **Design Rules**:
  - [ ] Emojis have **not** been used inside UI components (Font Awesome is used instead).
  - [ ] Layout is clean, accessible, and supports dark/light mode where applicable.
- [ ] **Package Lockfile**: I have avoided unnecessary modifications to `package-lock.json` (or I have provided an explanation below if changes were necessary).
- [ ] **Single Focus**: This PR contains changes focused on a **single issue/feature** only (no unrelated changes).
- [ ] **No Secrets**: I have confirmed that no secrets, API keys, or credentials are committed in this PR.

---

## 📂 Lockfile Change Explanation (If applicable)
<!-- If package-lock.json was modified, please explain why the changes were necessary (e.g., package installation/updates). -->


---

## 📸 Visual Proof (Mandatory for UI/UX changes)
<!--
Please attach screenshots, GIFs, or a short screen recording of your tool/game in action.
PRs that modify UI/UX without attaching proof may be closed.
-->

