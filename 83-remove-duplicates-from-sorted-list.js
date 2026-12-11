/**
 * @title 83. Remove Duplicates from Sorted List
 * @url https://leetcode.com/problems/remove-duplicates-from-sorted-list/
 * @topics Linked List
 *
 * @description
 * Given the head of a sorted linked list, delete all duplicates such that each element appears only once.
 * Return the linked list sorted as well.
 *
 * @constraints
 * - The number of nodes in the list is in the range [0, 300].
 * - -100 <= Node.val <= 100
 * - The list is guaranteed to be sorted in ascending order.
 *
 * @example
 * Input: head = [1,1,2]
 * Output: [1,2]
 *
 * @example
 * Input: head = [1,1,2,3,3]
 * Output: [1,2,3]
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
 * @return {ListNode}
 */
var deleteDuplicates = function(head) {
    let curr = head;
    if(head == null){
        return head;
    }
    while(curr.next != null){
        if(curr.val === curr.next.val){
            curr.next = curr.next.next;
        }
        else{
            curr = curr.next;
        }
    }
    return head;
};