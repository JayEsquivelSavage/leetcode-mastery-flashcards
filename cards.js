const flashcards = [
// ── WEEK A1 ─────────────────────────────────────────────────────────────────
{week:"A1",title:"Two Sum",difficulty:"Easy",topic:"Arrays & Hashing",
description:"Given an array <code>nums</code> and an integer <code>target</code>, return indices of the two numbers that add up to <code>target</code>. Each input has exactly one solution.",
complexity:"O(n) Time | O(n) Space",
explanation:"Store each value and its index in a hash map. For each number, check if <code>target - num</code> already exists in the map.",
rawCode:`class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        prevMap = {}
        for i, n in enumerate(nums):
            diff = target - n
            if diff in prevMap:
                return [prevMap[diff], i]
            prevMap[n] = i`},

{week:"A1",title:"Valid Anagram",difficulty:"Easy",topic:"Arrays & Hashing",
description:"Given two strings <code>s</code> and <code>t</code>, return <code>true</code> if <code>t</code> is an anagram of <code>s</code>, else return <code>false</code>.",
complexity:"O(n) Time | O(1) Space",
explanation:"Count character frequencies in <code>s</code>. Decrement counts for each character in <code>t</code>. If any count goes negative, it's not an anagram.",
rawCode:`class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        count = {}
        for c in s:
            count[c] = count.get(c, 0) + 1
        for c in t:
            count[c] = count.get(c, 0) - 1
            if count[c] < 0:
                return False
        return True`},

{week:"A1",title:"Group Anagrams",difficulty:"Medium",topic:"Arrays & Hashing",
description:"Given an array of strings <code>strs</code>, group the anagrams together. Return the answer in any order.",
complexity:"O(n·m·log m) Time | O(n·m) Space",
explanation:"Sort each string to create a canonical key. Group strings with the same sorted key into lists using a hash map.",
rawCode:`class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = collections.defaultdict(list)
        for s in strs:
            key = tuple(sorted(s))
            groups[key].append(s)
        return list(groups.values())`},

{week:"A1",title:"Contains Duplicate",difficulty:"Easy",topic:"Arrays & Hashing",
description:"Given an integer array <code>nums</code>, return <code>true</code> if any value appears at least twice, or <code>false</code> if every element is distinct.",
complexity:"O(n) Time | O(n) Space",
explanation:"Use a set to track seen values. If the current number is already in the set, return <code>True</code>.",
rawCode:`class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        seen = set()
        for n in nums:
            if n in seen:
                return True
            seen.add(n)
        return False`},

// ── WEEK A2 ─────────────────────────────────────────────────────────────────
{week:"A2",title:"Product of Array Except Self",difficulty:"Medium",topic:"Arrays & Hashing",
description:"Given an integer array <code>nums</code>, return an array <code>output</code> such that <code>output[i]</code> equals the product of all elements except <code>nums[i]</code>. Must run in O(n) without division.",
complexity:"O(n) Time | O(1) Space",
explanation:"Two passes: forward pass builds prefix products; backward pass multiplies in postfix products. No extra array needed.",
rawCode:`class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        res = [1] * n
        prefix = 1
        for i in range(n):
            res[i] = prefix
            prefix *= nums[i]
        postfix = 1
        for i in range(n - 1, -1, -1):
            res[i] *= postfix
            postfix *= nums[i]
        return res`},

{week:"A2",title:"Longest Palindromic Substring",difficulty:"Medium",topic:"Strings",
description:"Given a string <code>s</code>, return the longest palindromic substring in <code>s</code>.",
complexity:"O(n²) Time | O(1) Space",
explanation:"Expand around each center. For each index, expand outward for both odd-length and even-length palindromes, tracking the longest found.",
rawCode:`class Solution:
    def longestPalindrome(self, s: str) -> str:
        res = ""
        for i in range(len(s)):
            for l, r in [(i, i), (i, i + 1)]:
                while l >= 0 and r < len(s) and s[l] == s[r]:
                    if r - l + 1 > len(res):
                        res = s[l:r+1]
                    l -= 1
                    r += 1
        return res`},

{week:"A2",title:"Merge Intervals",difficulty:"Medium",topic:"Arrays",
description:"Given an array of <code>intervals</code> where <code>intervals[i] = [start, end]</code>, merge all overlapping intervals and return the result.",
complexity:"O(n log n) Time | O(n) Space",
explanation:"Sort by start time. For each interval, if it overlaps the last merged interval (start ≤ merged end), extend the end; otherwise append a new interval.",
rawCode:`class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])
        merged = [intervals[0]]
        for start, end in intervals[1:]:
            if start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        return merged`},

// ── SLIDING WINDOW / TWO POINTERS ────────────────────────────────────────────
{week:"SW",title:"Longest Substring Without Repeating Characters",difficulty:"Medium",topic:"Sliding Window",
description:"Given a string <code>s</code>, find the length of the longest substring without duplicate characters.",
complexity:"O(n) Time | O(n) Space",
explanation:"Sliding window with a Set. Move right pointer forward; if duplicate found, shrink from the left until removed.",
rawCode:`class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        charSet = set()
        l = 0
        res = 0
        for r in range(len(s)):
            while s[r] in charSet:
                charSet.remove(s[l])
                l += 1
            charSet.add(s[r])
            res = max(res, r - l + 1)
        return res`},

{week:"SW",title:"3Sum",difficulty:"Medium",topic:"Two Pointers",
description:"Given an integer array <code>nums</code>, return all triplets <code>[a, b, c]</code> such that <code>a + b + c == 0</code>. The solution must not contain duplicate triplets.",
complexity:"O(n²) Time | O(1) Space",
explanation:"Sort. For each element <code>a</code>, use two pointers on the remainder. Skip duplicates at every step to avoid repeated triplets.",
rawCode:`class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        res = []
        nums.sort()
        for i, a in enumerate(nums):
            if i > 0 and a == nums[i - 1]:
                continue
            l, r = i + 1, len(nums) - 1
            while l < r:
                threeSum = a + nums[l] + nums[r]
                if threeSum > 0:
                    r -= 1
                elif threeSum < 0:
                    l += 1
                else:
                    res.append([a, nums[l], nums[r]])
                    l += 1
                    while l < r and nums[l] == nums[l - 1]:
                        l += 1
        return res`},

{week:"SW",title:"Longest Substring with At Most K Distinct Characters",difficulty:"Medium",topic:"Sliding Window",
description:"Given a string <code>s</code> and integer <code>k</code>, return the length of the longest substring that contains at most <code>k</code> distinct characters.",
complexity:"O(n) Time | O(k) Space",
explanation:"Sliding window with a frequency map. When the map has more than <code>k</code> keys, shrink from the left. Track max window size throughout.",
rawCode:`class Solution:
    def lengthOfLongestSubstringKDistinct(self, s: str, k: int) -> int:
        count = {}
        l = 0
        res = 0
        for r in range(len(s)):
            count[s[r]] = count.get(s[r], 0) + 1
            while len(count) > k:
                count[s[l]] -= 1
                if count[s[l]] == 0:
                    del count[s[l]]
                l += 1
            res = max(res, r - l + 1)
        return res`},

// ── WEEK B: RECURSION & BACKTRACKING ────────────────────────────────────────
{week:"B",title:"Climbing Stairs",difficulty:"Easy",topic:"Recursion / DP",
description:"You are climbing a staircase of <code>n</code> steps. Each time you can climb 1 or 2 steps. In how many distinct ways can you reach the top?",
complexity:"O(n) Time | O(1) Space",
explanation:"This is Fibonacci. Each step count = previous two combined. Use two variables rolling forward instead of an array.",
rawCode:`class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        one, two = 1, 2
        for _ in range(3, n + 1):
            one, two = two, one + two
        return two`},

{week:"B",title:"Generate Parentheses",difficulty:"Medium",topic:"Backtracking",
description:"Given <code>n</code> pairs of parentheses, generate all combinations of well-formed parentheses.",
complexity:"O(4ⁿ/√n) Time | O(n) Space",
explanation:"Backtrack with two counters: open and close. Add <code>(</code> if open < n, add <code>)</code> if close < open. Append result when length == 2n.",
rawCode:`class Solution:
    def generateParenthesis(self, n: int) -> List[str]:
        res = []
        def backtrack(s, open, close):
            if len(s) == 2 * n:
                res.append(s)
                return
            if open < n:
                backtrack(s + "(", open + 1, close)
            if close < open:
                backtrack(s + ")", open, close + 1)
        backtrack("", 0, 0)
        return res`},

{week:"B",title:"Subsets",difficulty:"Medium",topic:"Backtracking",
description:"Given an integer array <code>nums</code> of unique elements, return all possible subsets (the power set). The solution must not contain duplicate subsets.",
complexity:"O(n·2ⁿ) Time | O(n) Space",
explanation:"Backtrack from each index, adding the current subset to results at every call. Append element, recurse, then pop (backtrack).",
rawCode:`class Solution:
    def subsets(self, nums: List[int]) -> List[List[int]]:
        res = []
        def backtrack(index, current):
            res.append(current[:])
            for i in range(index, len(nums)):
                current.append(nums[i])
                backtrack(i + 1, current)
                current.pop()
        backtrack(0, [])
        return res`},

{week:"B",title:"Combination Sum",difficulty:"Medium",topic:"Backtracking",
description:"Given an array of distinct integers <code>candidates</code> and a <code>target</code>, return all unique combinations that sum to <code>target</code>. Numbers may be used unlimited times.",
complexity:"O(2ⁿ) Time | O(n) Space",
explanation:"Backtrack from each start index. The same element can be reused by not incrementing the index. Stop if remaining becomes negative.",
rawCode:`class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        res = []
        def backtrack(start, current, remaining):
            if remaining == 0:
                res.append(current[:])
                return
            if remaining < 0:
                return
            for i in range(start, len(candidates)):
                current.append(candidates[i])
                backtrack(i, current, remaining - candidates[i])
                current.pop()
        backtrack(0, [], target)
        return res`},

{week:"B",title:"Permutations",difficulty:"Medium",topic:"Backtracking",
description:"Given an array <code>nums</code> of distinct integers, return all possible permutations in any order.",
complexity:"O(n·n!) Time | O(n) Space",
explanation:"Backtrack by choosing each remaining element for each position. Pass a copy of the remaining pool at each recursion level.",
rawCode:`class Solution:
    def permute(self, nums: List[int]) -> List[List[int]]:
        res = []
        def backtrack(current, remaining):
            if not remaining:
                res.append(current[:])
                return
            for i in range(len(remaining)):
                current.append(remaining[i])
                backtrack(current, remaining[:i] + remaining[i+1:])
                current.pop()
        backtrack([], nums)
        return res`},

// ── WEEK C: LINKED LISTS ────────────────────────────────────────────────────
{week:"C",title:"Merge Two Sorted Lists",difficulty:"Easy",topic:"Linked Lists",
description:"Merge two sorted linked lists and return the head of the merged list. The merged list should be made by splicing together the nodes of the two lists.",
complexity:"O(n+m) Time | O(1) Space",
explanation:"Use a dummy head. At each step, attach the smaller of the two current nodes and advance that pointer.",
rawCode:`class Solution:
    def mergeTwoLists(self, l1: ListNode, l2: ListNode) -> ListNode:
        dummy = ListNode(0)
        curr = dummy
        while l1 and l2:
            if l1.val <= l2.val:
                curr.next = l1
                l1 = l1.next
            else:
                curr.next = l2
                l2 = l2.next
            curr = curr.next
        curr.next = l1 or l2
        return dummy.next`},

{week:"C",title:"Remove Nth Node From End of List",difficulty:"Medium",topic:"Linked Lists",
description:"Given the head of a linked list, remove the <code>n</code>-th node from the end of the list and return its head.",
complexity:"O(n) Time | O(1) Space",
explanation:"Two-pointer trick: advance fast pointer n+1 steps ahead. Then move both until fast hits null. Slow is now at the node before the target.",
rawCode:`class Solution:
    def removeNthFromEnd(self, head: ListNode, n: int) -> ListNode:
        dummy = ListNode(0, head)
        fast = dummy
        slow = dummy
        for _ in range(n + 1):
            fast = fast.next
        while fast:
            fast = fast.next
            slow = slow.next
        slow.next = slow.next.next
        return dummy.next`},

{week:"C",title:"Linked List Cycle",difficulty:"Easy",topic:"Linked Lists",
description:"Given the head of a linked list, determine if the linked list has a cycle in it. Return <code>true</code> if a cycle exists.",
complexity:"O(n) Time | O(1) Space",
explanation:"Floyd's algorithm: slow moves 1 step, fast moves 2. If they ever meet, a cycle exists. If fast reaches null, no cycle.",
rawCode:`class Solution:
    def hasCycle(self, head: ListNode) -> bool:
        slow = head
        fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast:
                return True
        return False`},

{week:"C",title:"Palindrome Linked List",difficulty:"Easy",topic:"Linked Lists",
description:"Given the head of a singly linked list, return <code>true</code> if it is a palindrome or <code>false</code> otherwise.",
complexity:"O(n) Time | O(n) Space",
explanation:"Collect all values into a list. Check if the list of values equals its reverse.",
rawCode:`class Solution:
    def isPalindrome(self, head: ListNode) -> bool:
        vals = []
        curr = head
        while curr:
            vals.append(curr.val)
            curr = curr.next
        return vals == vals[::-1]`},

// ── WEEK D: STACKS & QUEUES ─────────────────────────────────────────────────
{week:"D",title:"Valid Parentheses",difficulty:"Easy",topic:"Stack",
description:"Given a string containing <code>(</code>, <code>)</code>, <code>{</code>, <code>}</code>, <code>[</code>, <code>]</code>, determine if the input string is valid (brackets must be closed in the correct order).",
complexity:"O(n) Time | O(n) Space",
explanation:"Use a stack. Push open brackets. For closing brackets, check the stack top matches; if not, return False. At the end the stack must be empty.",
rawCode:`class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', '}': '{', ']': '['}
        for c in s:
            if c in mapping:
                if not stack or stack[-1] != mapping[c]:
                    return False
                stack.pop()
            else:
                stack.append(c)
        return len(stack) == 0`},

{week:"D",title:"Daily Temperatures",difficulty:"Medium",topic:"Stack",
description:"Given an array <code>temperatures</code>, return an array <code>answer</code> where <code>answer[i]</code> is the number of days until a warmer temperature. If no future day is warmer, put <code>0</code>.",
complexity:"O(n) Time | O(n) Space",
explanation:"Monotonic stack storing (temperature, index) pairs. When a warmer temperature is found, pop from the stack and record the distance.",
rawCode:`class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        n = len(temperatures)
        res = [0] * n
        stack = []
        for i, t in enumerate(temperatures):
            while stack and t > stack[-1][0]:
                _, j = stack.pop()
                res[j] = i - j
            stack.append((t, i))
        return res`},

{week:"D",title:"Min Stack",difficulty:"Medium",topic:"Stack",
description:"Design a stack that supports push, pop, top, and retrieving the minimum element — all in O(1) time.",
complexity:"O(1) all ops | O(n) Space",
explanation:"Maintain a parallel min_stack that tracks the current minimum at each level. Push the minimum of the new value and the current minimum.",
rawCode:`class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val: int) -> None:
        self.stack.append(val)
        min_val = min(val, self.min_stack[-1] if self.min_stack else val)
        self.min_stack.append(min_val)

    def pop(self) -> None:
        self.stack.pop()
        self.min_stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_stack[-1]`},

// ── WEEK E/F: TREES ─────────────────────────────────────────────────────────
{week:"EF",title:"Maximum Depth of Binary Tree",difficulty:"Easy",topic:"Trees",
description:"Given the root of a binary tree, return its maximum depth — the number of nodes along the longest path from root to the farthest leaf.",
complexity:"O(n) Time | O(h) Space",
explanation:"Recursively get the depth of left and right subtrees. The depth of any node is 1 + max(left depth, right depth).",
rawCode:`class Solution:
    def maxDepth(self, root: TreeNode) -> int:
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left),
                       self.maxDepth(root.right))`},

{week:"EF",title:"Invert Binary Tree",difficulty:"Easy",topic:"Trees",
description:"Given the root of a binary tree, invert the tree (mirror it), and return its root.",
complexity:"O(n) Time | O(h) Space",
explanation:"Recursively swap left and right children at every node. The base case is a null node.",
rawCode:`class Solution:
    def invertTree(self, root: TreeNode) -> TreeNode:
        if not root:
            return None
        root.left, root.right = root.right, root.left
        self.invertTree(root.left)
        self.invertTree(root.right)
        return root`},

{week:"EF",title:"Validate Binary Search Tree",difficulty:"Medium",topic:"Trees",
description:"Given the root of a binary tree, determine if it is a valid binary search tree (BST). In a valid BST, each node's value must be strictly between its ancestor min and max bounds.",
complexity:"O(n) Time | O(h) Space",
explanation:"Pass down a valid range (min, max) for each subtree. A node is invalid if its value is outside the range. Recurse with tightened bounds.",
rawCode:`class Solution:
    def isValidBST(self, root: TreeNode) -> bool:
        def validate(node, min_val, max_val):
            if not node:
                return True
            if node.val <= min_val or node.val >= max_val:
                return False
            return (validate(node.left, min_val, node.val) and
                    validate(node.right, node.val, max_val))
        return validate(root, float('-inf'), float('inf'))`},

{week:"EF",title:"Diameter of Binary Tree",difficulty:"Easy",topic:"Trees",
description:"Given the root of a binary tree, return the length of its diameter — the longest path between any two nodes (need not pass through the root).",
complexity:"O(n) Time | O(h) Space",
explanation:"DFS to compute height of each subtree. At each node, update a global max with left height + right height. Return 1 + max child height.",
rawCode:`class Solution:
    def diameterOfBinaryTree(self, root: TreeNode) -> int:
        self.res = 0
        def dfs(node):
            if not node:
                return 0
            left = dfs(node.left)
            right = dfs(node.right)
            self.res = max(self.res, left + right)
            return 1 + max(left, right)
        dfs(root)
        return self.res`},

{week:"EF",title:"Symmetric Tree",difficulty:"Easy",topic:"Trees",
description:"Given the root of a binary tree, check whether it is a mirror of itself (symmetric around its center).",
complexity:"O(n) Time | O(h) Space",
explanation:"Recursively check if left and right subtrees are mirrors: their roots must match, and left.left mirrors right.right and left.right mirrors right.left.",
rawCode:`class Solution:
    def isSymmetric(self, root: TreeNode) -> bool:
        def isMirror(left, right):
            if not left and not right:
                return True
            if not left or not right:
                return False
            return (left.val == right.val and
                    isMirror(left.left, right.right) and
                    isMirror(left.right, right.left))
        return isMirror(root.left, root.right)`},

{week:"EF",title:"Lowest Common Ancestor of BST",difficulty:"Medium",topic:"Trees",
description:"Given a BST and two nodes <code>p</code> and <code>q</code>, find their lowest common ancestor (LCA). The LCA is defined as the lowest node that has both p and q as descendants.",
complexity:"O(h) Time | O(1) Space",
explanation:"Use BST properties. If both p and q are less than root, go left. If both greater, go right. Otherwise the current node is the LCA.",
rawCode:`class Solution:
    def lowestCommonAncestor(self, root, p, q):
        if p.val < root.val and q.val < root.val:
            return self.lowestCommonAncestor(root.left, p, q)
        if p.val > root.val and q.val > root.val:
            return self.lowestCommonAncestor(root.right, p, q)
        return root`},

// ── WEEK G: GRAPHS ───────────────────────────────────────────────────────────
{week:"G",title:"Number of Islands",difficulty:"Medium",topic:"Graphs",
description:"Given an <code>m x n</code> grid of <code>'1'</code> (land) and <code>'0'</code> (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.",
complexity:"O(m·n) Time | O(m·n) Space",
explanation:"DFS from each unvisited land cell. Mark all connected land cells as visited. Every DFS start is a new island.",
rawCode:`class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        rows, cols = len(grid), len(grid[0])
        visited = set()
        count = 0
        def dfs(r, c):
            if (r < 0 or c < 0 or r >= rows or c >= cols
                    or grid[r][c] == '0' or (r, c) in visited):
                return
            visited.add((r, c))
            dfs(r+1, c); dfs(r-1, c)
            dfs(r, c+1); dfs(r, c-1)
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == '1' and (r, c) not in visited:
                    dfs(r, c)
                    count += 1
        return count`},

{week:"G",title:"Course Schedule",difficulty:"Medium",topic:"Graphs",
description:"There are <code>numCourses</code> courses. Given a list of <code>prerequisites [a, b]</code> (must take b before a), determine if you can finish all courses (i.e., no cycle exists).",
complexity:"O(V+E) Time | O(V+E) Space",
explanation:"Build an adjacency list. DFS with 3 states: unvisited (0), visiting (1), done (2). If we reach a visiting node, there's a cycle.",
rawCode:`class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        adj = {i: [] for i in range(numCourses)}
        for a, b in prerequisites:
            adj[a].append(b)
        state = [0] * numCourses
        def dfs(node):
            if state[node] == 1:
                return False
            if state[node] == 2:
                return True
            state[node] = 1
            for nei in adj[node]:
                if not dfs(nei):
                    return False
            state[node] = 2
            return True
        for i in range(numCourses):
            if not dfs(i):
                return False
        return True`},

// ── WEEK H: 1D DYNAMIC PROGRAMMING ─────────────────────────────────────────
{week:"H",title:"House Robber",difficulty:"Medium",topic:"1D Dynamic Programming",
description:"You are a robber. Adjacent houses cannot be robbed on the same night. Given an integer array <code>nums</code> representing house amounts, return the maximum you can rob tonight.",
complexity:"O(n) Time | O(1) Space",
explanation:"At each house: rob it (prev + curr) or skip it (curr). Roll two variables forward. No array needed.",
rawCode:`class Solution:
    def rob(self, nums: List[int]) -> int:
        prev, curr = 0, 0
        for n in nums:
            prev, curr = curr, max(curr, prev + n)
        return curr`},

{week:"H",title:"Maximum Subarray",difficulty:"Medium",topic:"1D Dynamic Programming",
description:"Given an integer array <code>nums</code>, find the subarray with the largest sum and return its sum (Kadane's Algorithm).",
complexity:"O(n) Time | O(1) Space",
explanation:"Track the running sum. At each element: either extend the current subarray or start fresh. Keep track of the global max.",
rawCode:`class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        max_sum = nums[0]
        curr_sum = nums[0]
        for n in nums[1:]:
            curr_sum = max(n, curr_sum + n)
            max_sum = max(max_sum, curr_sum)
        return max_sum`},

{week:"H",title:"Best Time to Buy and Sell Stock",difficulty:"Easy",topic:"1D Dynamic Programming",
description:"Given an array <code>prices</code> where <code>prices[i]</code> is the price of a stock on day <code>i</code>, return the maximum profit from one buy and one sell. Return 0 if no profit is possible.",
complexity:"O(n) Time | O(1) Space",
explanation:"Track the minimum price seen so far and the maximum profit. For each price, update both.",
rawCode:`class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        min_price = prices[0]
        max_profit = 0
        for price in prices[1:]:
            max_profit = max(max_profit, price - min_price)
            min_price = min(min_price, price)
        return max_profit`},

{week:"H",title:"Coin Change",difficulty:"Medium",topic:"1D Dynamic Programming",
description:"Given an array of coin denominations and an amount, return the fewest coins needed to make the amount. Return <code>-1</code> if it's not possible.",
complexity:"O(n·amount) Time | O(amount) Space",
explanation:"Bottom-up DP. For each amount from 1 to target, try each coin: dp[a] = min(dp[a], 1 + dp[a - coin]).",
rawCode:`class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        dp = [float('inf')] * (amount + 1)
        dp[0] = 0
        for a in range(1, amount + 1):
            for c in coins:
                if a - c >= 0:
                    dp[a] = min(dp[a], 1 + dp[a - c])
        return dp[amount] if dp[amount] != float('inf') else -1`},

// ── WEEK I: 2D DYNAMIC PROGRAMMING ─────────────────────────────────────────
{week:"I",title:"Unique Paths",difficulty:"Medium",topic:"2D Dynamic Programming",
description:"A robot starts at the top-left corner of an <code>m x n</code> grid and can only move right or down. How many unique paths are there to the bottom-right corner?",
complexity:"O(m·n) Time | O(m·n) Space",
explanation:"DP table where dp[r][c] = dp[r-1][c] + dp[r][c-1]. The first row and column are all 1s (only one way to reach them).",
rawCode:`class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        dp = [[1] * n for _ in range(m)]
        for r in range(1, m):
            for c in range(1, n):
                dp[r][c] = dp[r-1][c] + dp[r][c-1]
        return dp[m-1][n-1]`},

{week:"I",title:"Longest Common Subsequence",difficulty:"Medium",topic:"2D Dynamic Programming",
description:"Given two strings <code>text1</code> and <code>text2</code>, return the length of their longest common subsequence. Return 0 if none exists.",
complexity:"O(m·n) Time | O(m·n) Space",
explanation:"2D DP table. If characters match: dp[i][j] = 1 + dp[i-1][j-1]. Otherwise: dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
rawCode:`class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        m, n = len(text1), len(text2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if text1[i-1] == text2[j-1]:
                    dp[i][j] = 1 + dp[i-1][j-1]
                else:
                    dp[i][j] = max(dp[i-1][j], dp[i][j-1])
        return dp[m][n]`},

{week:"I",title:"Counting Bits",difficulty:"Easy",topic:"2D Dynamic Programming",
description:"Given an integer <code>n</code>, return an array of length <code>n+1</code> where <code>ans[i]</code> is the number of 1s in the binary representation of <code>i</code>.",
complexity:"O(n) Time | O(n) Space",
explanation:"Each number <code>i</code> has one more bit than <code>i - offset</code>, where offset is the highest power of 2 ≤ i. Double offset when i == offset * 2.",
rawCode:`class Solution:
    def countBits(self, n: int) -> List[int]:
        dp = [0] * (n + 1)
        offset = 1
        for i in range(1, n + 1):
            if offset * 2 == i:
                offset = i
            dp[i] = 1 + dp[i - offset]
        return dp`},

// ── WEEK J/K: BACKTRACKING II ────────────────────────────────────────────────
{week:"JK",title:"Word Search",difficulty:"Medium",topic:"Backtracking",
description:"Given an <code>m x n</code> grid of characters and a string <code>word</code>, return <code>true</code> if the word exists in the grid by sequentially adjacent (horizontal/vertical) cells. Each cell may only be used once.",
complexity:"O(m·n·4^L) Time | O(L) Space",
explanation:"DFS from each cell. Mark visited cells. At each step, check bounds, visited status, and character match. Backtrack by unmarking visited.",
rawCode:`class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0])
        visited = set()
        def dfs(r, c, idx):
            if idx == len(word):
                return True
            if (r < 0 or c < 0 or r >= rows or c >= cols
                    or (r, c) in visited or board[r][c] != word[idx]):
                return False
            visited.add((r, c))
            res = (dfs(r+1, c, idx+1) or dfs(r-1, c, idx+1) or
                   dfs(r, c+1, idx+1) or dfs(r, c-1, idx+1))
            visited.remove((r, c))
            return res
        for r in range(rows):
            for c in range(cols):
                if dfs(r, c, 0):
                    return True
        return False`},

{week:"JK",title:"Letter Case Permutation",difficulty:"Medium",topic:"Backtracking",
description:"Given a string <code>s</code>, transform every letter individually to be lowercase or uppercase to create another string. Return a list of all possible strings.",
complexity:"O(2^L·L) Time | O(2^L·L) Space",
explanation:"Backtrack character by character. For digits, only one choice. For letters, branch into lowercase and uppercase versions.",
rawCode:`class Solution:
    def letterCasePermutation(self, s: str) -> List[str]:
        res = []
        def backtrack(i, current):
            if i == len(s):
                res.append(current)
                return
            backtrack(i + 1, current + s[i])
            if s[i].isalpha():
                backtrack(i + 1, current + s[i].swapcase())
        backtrack(0, "")
        return res`},

// ── WEEK L/M: SORTING & BINARY SEARCH ───────────────────────────────────────
{week:"LM",title:"Merge Sorted Array",difficulty:"Easy",topic:"Sorting",
description:"Merge two sorted arrays <code>nums1</code> (m elements + buffer) and <code>nums2</code> (n elements) into <code>nums1</code> in-place in sorted order.",
complexity:"O(m+n) Time | O(1) Space",
explanation:"Start from the end of both arrays. Compare from the back and place the larger element at position m+n-1. Work backwards to avoid overwriting.",
rawCode:`class Solution:
    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:
        i, j, k = m - 1, n - 1, m + n - 1
        while i >= 0 and j >= 0:
            if nums1[i] > nums2[j]:
                nums1[k] = nums1[i]
                i -= 1
            else:
                nums1[k] = nums2[j]
                j -= 1
            k -= 1
        while j >= 0:
            nums1[k] = nums2[j]
            j -= 1
            k -= 1`},

{week:"LM",title:"Sort Colors",difficulty:"Medium",topic:"Sorting",
description:"Given an array with values 0, 1, or 2 (red/white/blue), sort it in-place so all 0s come first, then 1s, then 2s. Must solve in one pass.",
complexity:"O(n) Time | O(1) Space",
explanation:"Dutch National Flag algorithm with 3 pointers (l, mid, r). Swap 0s to front, 2s to back. Skip 1s in place.",
rawCode:`class Solution:
    def sortColors(self, nums: List[int]) -> None:
        l, mid, r = 0, 0, len(nums) - 1
        while mid <= r:
            if nums[mid] == 0:
                nums[l], nums[mid] = nums[mid], nums[l]
                l += 1
                mid += 1
            elif nums[mid] == 1:
                mid += 1
            else:
                nums[mid], nums[r] = nums[r], nums[mid]
                r -= 1`},

{week:"LM",title:"Binary Search",difficulty:"Easy",topic:"Binary Search",
description:"Given a sorted array of integers <code>nums</code> and an integer <code>target</code>, return the index of <code>target</code> or <code>-1</code> if not found.",
complexity:"O(log n) Time | O(1) Space",
explanation:"Maintain left and right pointers. At each step, compare mid to target. Narrow the search half accordingly until found or pointers cross.",
rawCode:`class Solution:
    def search(self, nums: List[int], target: int) -> int:
        l, r = 0, len(nums) - 1
        while l <= r:
            mid = (l + r) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                l = mid + 1
            else:
                r = mid - 1
        return -1`},

{week:"LM",title:"First Bad Version",difficulty:"Easy",topic:"Binary Search",
description:"You have <code>n</code> versions and an API <code>isBadVersion</code>. All versions after the first bad one are also bad. Find the first bad version with minimal API calls.",
complexity:"O(log n) Time | O(1) Space",
explanation:"Binary search the answer. If mid is bad, the answer is ≤ mid (set r = mid). If good, the answer is > mid (set l = mid + 1).",
rawCode:`class Solution:
    def firstBadVersion(self, n: int) -> int:
        l, r = 1, n
        while l < r:
            mid = (l + r) // 2
            if isBadVersion(mid):
                r = mid
            else:
                l = mid + 1
        return l`},

{week:"LM",title:"Search in Rotated Sorted Array",difficulty:"Medium",topic:"Binary Search",
description:"Given a rotated sorted array (no duplicates) and a target, return the index of the target or <code>-1</code> if not found.",
complexity:"O(log n) Time | O(1) Space",
explanation:"Binary search with extra logic: determine which half is sorted. If target lies in the sorted half, search there. Otherwise search the other half.",
rawCode:`class Solution:
    def search(self, nums: List[int], target: int) -> int:
        l, r = 0, len(nums) - 1
        while l <= r:
            mid = (l + r) // 2
            if nums[mid] == target:
                return mid
            if nums[l] <= nums[mid]:
                if nums[l] <= target < nums[mid]:
                    r = mid - 1
                else:
                    l = mid + 1
            else:
                if nums[mid] < target <= nums[r]:
                    l = mid + 1
                else:
                    r = mid - 1
        return -1`},
];
