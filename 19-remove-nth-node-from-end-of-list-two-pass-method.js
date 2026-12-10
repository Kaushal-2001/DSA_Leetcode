/**
 * @title 19. Remove Nth Node From End of List
 * @url https://leetcode.com/problems/remove-nth-node-from-end-of-list/
 * @topics Linked List, Two Pointers
 *
 * @description
 * Given the head of a linked list, remove the nth node from the end of the list and return its head.
 *
 * Follow up: Could you do this in one pass?
 *
 * @constraints
 * - The number of nodes in the list is sz.
 * - 1 <= sz <= 30
 * - 0 <= Node.val <= 100
 * - 1 <= n <= sz
 *
 * @example
 * Input: head = [1,2,3,4,5], n = 2
 * Output: [1,2,3,5]
 *
 * @example
 * Input: head = [1], n = 1
 * Output: []
 *
 * @example
 * Input: head = [1,2], n = 1
 * Output: [1]
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function(head, n) {
    let sentinal = new ListNode();
    sentinal.next = head;
    let first = 0;
    let second = sentinal;

    while(head != null){
        if (first >= n) {
            head = head.next;
            first++;
            second = second.next;
        }
        else {
            head = head.next;
            first++;
        }
    }
    second.next = second.next.next;

    return sentinal.next;
};