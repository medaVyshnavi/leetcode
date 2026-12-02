/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var goodNodes = function(root) {
    let goodNodes = 0

    function traversal(curr, maxSeen){
        if(curr.val >= maxSeen){
            goodNodes++
        }

        maxSeen = Math.max(maxSeen,curr.val)
        curr.left && traversal(curr.left, maxSeen)
        curr.right && traversal(curr.right, maxSeen)
    }

    traversal(root,-Infinity)
    return goodNodes
};