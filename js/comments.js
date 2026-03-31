// Enhanced comment system for blog detail page
document.addEventListener('DOMContentLoaded', function() {
    // Get the necessary elements
    const commentsSection = document.querySelector('.comments-section');
    const commentCount = document.querySelector('.comments-section h3');
    const mainCommentForm = document.querySelector('.reply-form form');

    // Initialize comment counter
    let commentCounter = 2; // Start with 2 existing comments

    // Update comment count in heading
    function updateCommentCount() {
        if (commentCount) {
            commentCount.textContent = `Blog Comments (${commentCounter})`;
        }
    }

    // Format the date in the required format
    function getFormattedDate() {
        const date = new Date();
        const day = date.getDate();
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'];
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
    }

    // Create a custom notification instead of using alert
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'custom-notification';
        notification.style.position = 'fixed';
        notification.style.top = '50%';
        notification.style.left = '50%';
        notification.style.transform = 'translate(-50%, -50%)';
        notification.style.backgroundColor = '#333';
        notification.style.color = 'white';
        notification.style.padding = '20px';
        notification.style.borderRadius = '5px';
        notification.style.zIndex = '1000';
        notification.style.textAlign = 'center';
        notification.style.maxWidth = '80%';
        notification.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';

        // Add content
        notification.innerHTML = `
      <p>${message}</p>
      <button style="background-color: #00CC99; color: white; border: none; padding: 8px 16px; 
                   border-radius: 4px; margin-top: 10px; cursor: pointer; transition: background-color 0.3s;">OK</button>
    `;

        // Add to DOM
        document.body.appendChild(notification);

        // Add event listener to the OK button
        const okButton = notification.querySelector('button');
        okButton.addEventListener('click', function() {
            document.body.removeChild(notification);
        });

        // Add hover effect
        okButton.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#00b386';
        });
        okButton.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#00CC99';
        });

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 5000);
    }

    // Validate that all required fields are filled
    function validateForm(formElement) {
        const requiredFields = formElement.querySelectorAll('input[type="text"], input[type="email"], textarea');
        let isValid = true;
        let emptyFields = [];

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#dc3545';
                emptyFields.push(field.placeholder || 'Field');
            } else {
                field.style.borderColor = '#ced4da';
            }
        });

        if (!isValid) {
            showNotification('Please fill out all required fields.');
        }

        return isValid;
    }

    // Handle main comment form submission
    if (mainCommentForm) {
        mainCommentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate the form
            if (!validateForm(this)) {
                return;
            }

            // Get form data
            const firstName = this.querySelector('input[placeholder="First Name"]').value.trim();
            const lastName = this.querySelector('input[placeholder="Last Name"]').value.trim();
            const email = this.querySelector('input[placeholder="Email"]').value.trim();
            const message = this.querySelector('textarea').value.trim();

            // Create new comment
            const commentElement = document.createElement('div');
            commentElement.className = 'comment';
            commentElement.setAttribute('data-comment-id', Date.now());

            // Create the comment HTML structure
            commentElement.innerHTML = `
        <div class="comment-avatar">
          <span>${firstName.charAt(0).toUpperCase()}</span>
        </div>
        <div class="comment-content">
          <div class="comment-header">
            <div>
              <h4>${firstName} ${lastName.charAt(0)}.</h4>
              <p class="comment-date">${getFormattedDate()}</p>
            </div>
            <button class="reply-btn">
              <i class="fa-solid fa-reply"></i>
              Reply
            </button>
          </div>
          <p>${message}</p>
        </div>
      `;

            // Add the new comment to the comments section
            commentsSection.appendChild(commentElement);

            // Increment comment counter and update the display
            commentCounter++;
            updateCommentCount();

            // Reset the form
            this.reset();

            // Show success notification
            showNotification('Thank you for your comment! It will be reviewed and posted soon.');

            // Add event listener to the reply button
            const replyButton = commentElement.querySelector('.reply-btn');
            addReplyFunctionality(replyButton);
        });
    }

    // Function to handle reply functionality
    function addReplyFunctionality(button) {
        button.addEventListener('click', function() {
            // Get the parent comment
            const parentComment = this.closest('.comment');
            const commentId = parentComment.getAttribute('data-comment-id');

            // Check if reply form already exists
            const existingForm = document.querySelector(`.reply-form-${commentId}`);
            if (existingForm) {
                existingForm.remove();
                return;
            }

            // Remove any other open reply forms
            const openForms = document.querySelectorAll('.reply-comment-form');
            openForms.forEach(form => form.remove());

            // Create reply form
            const replyForm = document.createElement('div');
            replyForm.className = `reply-comment-form reply-form-${commentId}`;
            replyForm.style.marginBottom = '1.5rem';
            replyForm.style.marginLeft = '3rem';
            replyForm.style.padding = '1rem';
            replyForm.style.backgroundColor = '#f8f9fa';
            replyForm.style.borderRadius = '0.5rem';

            replyForm.innerHTML = `
        <textarea placeholder="Write your reply..." style="width: 100%; padding: 0.75rem; border: 1px solid #ced4da; border-radius: 0.25rem; margin-bottom: 1rem; font-family: inherit;"></textarea>
        <button class="submit-reply-btn" style="background-color: #00CC99; color: white; font-weight: 500; padding: 0.5rem 1rem; border: none; border-radius: 0.25rem; cursor: pointer; transition: background-color 0.3s;">Submit Reply</button>
        <button class="cancel-reply-btn" style="background-color: transparent; border: none; color: #6c757d; margin-left: 0.5rem; cursor: pointer;">Cancel</button>
      `;

            // Insert the form after the comment
            parentComment.after(replyForm);

            // Focus on the textarea and add focus styling
            setTimeout(() => {
                const textarea = replyForm.querySelector('textarea');
                textarea.focus();

                // Add focus event listeners for green border
                textarea.addEventListener('focus', function() {
                    this.style.borderColor = '#00CC99';
                    this.style.boxShadow = '0 0 0 3px rgba(0, 204, 153, 0.25)';
                });

                textarea.addEventListener('blur', function() {
                    this.style.borderColor = '#ced4da';
                    this.style.boxShadow = 'none';
                });
            }, 100);

            // Add hover effect to submit button
            const submitButton = replyForm.querySelector('.submit-reply-btn');
            submitButton.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#00b386';
            });
            submitButton.addEventListener('mouseleave', function() {
                this.style.backgroundColor = '#00CC99';
            });

            // Cancel button handler
            const cancelButton = replyForm.querySelector('.cancel-reply-btn');
            cancelButton.addEventListener('click', function() {
                replyForm.remove();
            });

            // Submit button handler
            submitButton.addEventListener('click', function() {
                const replyText = replyForm.querySelector('textarea').value.trim();

                if (!replyText) {
                    showNotification('Please write your reply before submitting.');
                    return;
                }

                // Create the reply element
                const replyElement = document.createElement('div');
                replyElement.className = 'comment';
                replyElement.style.marginLeft = '3rem';
                replyElement.style.marginBottom = '1.5rem';
                replyElement.setAttribute('data-comment-id', Date.now());

                replyElement.innerHTML = `
          <div class="comment-avatar">
            <span>YOU</span>
          </div>
          <div class="comment-content">
            <div class="comment-header">
              <div>
                <h4>You</h4>
                <p class="comment-date">${getFormattedDate()}</p>
              </div>
              <button class="reply-btn">
                <i class="fa-solid fa-reply"></i>
                Reply
              </button>
            </div>
            <p>${replyText}</p>
          </div>
        `;

                // Insert the reply after the reply form
                replyForm.after(replyElement);

                // Remove the reply form
                replyForm.remove();

                // Add reply functionality to the new reply (for nested replies)
                const newReplyButton = replyElement.querySelector('.reply-btn');
                addReplyFunctionality(newReplyButton);

                // Show success notification
                showNotification('Your reply has been posted!');
            });
        });
    }

    // Add reply functionality to existing reply buttons
    const existingReplyButtons = document.querySelectorAll('.reply-btn');
    existingReplyButtons.forEach(button => {
        addReplyFunctionality(button);
    });
});