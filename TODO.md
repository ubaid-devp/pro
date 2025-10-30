# TODO: Connect Contact Form to Strapi

## Steps to Complete
- [ ] Import `apiService` from `../services/api/api` in `Contact.tsx`
- [ ] Add `error` state to handle submission errors
- [ ] Add `ErrorMessage` styled component for UI feedback
- [ ] Update `handleSubmit` function to call `apiService.submitContact(formData)` with try-catch error handling
- [ ] Add error message display in the JSX after the success message
- [ ] Test the form submission to ensure it posts to Strapi correctly
- [ ] Verify error handling works (e.g., simulate network error)
