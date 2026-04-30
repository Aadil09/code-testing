const en = {
  // validator messages
  accepted: "The :attr must be accepted",
  email: "The :attr must be a valid email address",
  exists: "The selected :attr is invalid",
  in: "The selected :attr is invalid",
  integer: "The :attr must be an integer",
  required: "The :attr field is required",
  required_if: "The :attr field is required when :other is :value",
  required_unless: "The :attr field is required unless :other is in :values",

  // Messages
  rest_keywords_success: "Success!",
  rest_keywords_login_success: "Log in successfully!",
  rest_user_country_added_success: "User country added successfully",
  rest_email_already_verified: "This email already verified before!!",
  rest_forgot_pin_send_mail_success:
    "We have sent you an email please check and change your pin",
  rest_keywords_send_mail_again_for_verification:
    "This account is already exist but not verified, Please check your email and verify your account",

  rest_keywords_nodata: "No data found!",
  rest_keywords_image_removed_success: "Image removed successfully",
  rest_keywords_report_removed_success: "Report removed successfully",
  rest_social_id_already_exists:
    "This social account is already registered. Please login instead",
  rest_keywords_apikey_not_found: "Please provide API key",
  rest_admin_email_already_exists: "Email already exists",

  rest_admin_added_success: "Sub admin added successfully",

  rest_email_not_found: "Email not found",
  rest_admin_updated_success: "Sub admin updated successfully",
  rest_changerequest_updated_success:
    "Change request status has been updated successfully",
  rest_keywords_delete_subadmin_success:
    "Subadmin has been deleted successfully",
  rest_subadmin_not_found: "Subadmin not found",
  rest_keywords_invalid_api_key: "Invalid API key",
  rest_contact_edit_success: "Contact details has been updated successfully",
  rest_request_not_found: "Change request not found",
  data_not_found_for_decryption: "Data not found for decryption",
  rest_keywords_api_no_data: "Oops! There is no such data",
  rest_keywords_tokeninvalid: "Invalid token provided.",
  rest_keywords_token_in_valid: "Invalid token provided.",
  rest_keywords_token_not_found: "Please provide token",
  rest_keywords_invalidparam: "Invalid parameters provided",
  rest_keywords_invalid_details: "Please enter valid details",
  rest_keywords_something_went_wrong: "Oops! Something went wrong.",
  rest_keywords_invalid_logindetails: "Please enter valid login credentials.",
  rest_signup_added_success:
    "Signup done successfully, We have sent you an email please check your email & verify your account!!",
  rest_signup_data_not_found: "Signup data not found",
  rest_keywords_user_signup_success:
    "Signup Successfully, Please check your email to verify it & login to the application",
  rest_keywords_user_signup_failed: "Failed to signup, Please try again",
  rest_keywords_email_notvalid_message:
    "Please enter correct email and password",
  rest_keywords_failed_to_send_verification_email:
    "Something went wrong sending verification email, Please try again later.",
  rest_section_found_success: "Section list displayed successfully",

  rest_keywords_otp_verify: "Please Check your mobile sms and verify OTP code",
  rest_keywords_somethingwrong_sendingotp:
    "Something went wrong sending opt code, Please try again later",
  rest_keywords_sendingotp_success:
    "OTP sent to your mobile number successfully",
  rest_keywords_sendingotp_error: "OTP not sent, due to server issue",

  rest_keywords_otp_verified: "OTP verified successfully",

  rest_keywords_invalid_password: "Please enter valid password",
  rest_keywords_password_update_error:
    "Password not changed, due to server issue",
  rest_keywords_password_update_failed: "Failed to update password",
  rest_keywords_password_not_match:
    "Oops new password and confirm password should be same",

  rest_keywords_user_login_success: "Login successfully",
  rest_keywords_not_socialregister_user:
    "This social media account is not registered with us",
  rest_keywords_userdetailsnot_found:
    "Something went wrong, user details are missing",
  rest_keywords_user_data_successfound: "User details found successfully.",
  rest_keywords_otp_sent_to_email:
    "OTP has been successfully sent to your registered email.",
  rest_keywords_otp_not_sent: "OTP not sent, due to server issue",
  rest_keywords_user_email_doesnot_exist:
    "Email you have provided does not exist. Please signup",
  rest_keywords_user_doesnot_exist:
    "Email & Phone Number you have provided does not exist. Please signup",
  rest_keywords_user_Active_doesnot_exist:
    "The admin has inactivated the account, so it cannot be used.",
  rest_keywords_user_Block_doesnot_exist:
    "The admin has blocked the account, so it cannot be used.",
  rest_keywords_user_email_not_verified:
    "Your email is not verified yet. Please verify",
  rest_deals_interested_success: "Deal has been marked as Interested",
  rest_deals_pass_success: "Deal has been marked as Uninterested",
  rest_keywords_changerequest_success: "Details submitted successfully",
  rest_keywords_startup_bank_added_success:
    "Bank Details submitted successfully",
  rest_keywords_file_not_uploaded: "File not uploaded. Please try again",
  rest_keywords_file_uploaded_success: "File uploaded successfully",
  rest_keywords_startup_bank_view: "Bank Details displayed successfully",
  rest_keywords_startup_bank_not_found: "Bank details not found",
  rest_keywords_user_mobile_not_verified:
    "Your mobile number is not verified yet. Please verify",
  rest_keywords_user_signedup_with_social:
    "You are signed up with Social accounts, Please try login with it.",
  rest_keywords_user_forgot_password_success:
    "Forgot password mail sent successfully",
  rest_keywords_user_forgot_password_failed:
    "Failed to sent forgot password mail, please try again.",
  rest_keywords_profile_update_success: "Profile updated successfully.",
  rest_keywords_investor_update_success: "Investor updated successfully.",
  rest_email_already_exists:
    "Email already exists. Please try with different email",
  rest_mobile_already_exists:
    "Mobile number already exists. Please try with different mobile number",

  // FAQ Messages
  rest_faq_created_success: "FAQ created successfully",
  rest_faq_updated_success: "FAQ updated successfully",
  rest_faq_deleted_success: "FAQ deleted successfully",
  rest_faq_not_found: "FAQ not found",
  rest_faq_details_success: "FAQ details found successfully",
  rest_faq_activated_success: "FAQ activated successfully",
  rest_faq_deactivated_success: "FAQ deactivated successfully",
  rest_faqs_found_success: "FAQs list found successfully",

  // CMS Page Messages
  rest_cms_page_not_found: "CMS page not found",
  rest_cms_page_found_success: "CMS page found successfully",
  rest_cms_page_updated_success: "CMS page updated successfully",

  rest_keywords_page_content_update_success:
    "Page content updated successfully",
  rest_keywords_page_content_added_success: "Page content added successfully",
  rest_users_list_found_success: "Users list found successfully",
  rest_faq_list_found_success: "Faqs list found successfully",

  rest_signup_mail_not_sent_error:
    "Oops!! Something went wrong while creating your account, Please try again later",
  rest_startup_basic_status_not_approved:
    "Oops! Your approval is still pending",

  rest_token_not_exist: "Oops!! Something went wrong with token",
  rest_otp_not_exist: "Oops!! Something went wrong with otp",
  rest_keywords_email_otp_missmatch: "Please Enter valid OTP code",
  rest_keywords_email_missmatch: "Please Enter valid Email",
  rest_keywords_phone_number_missmatch:
    "Please Enter valid OTP code or phone number",
  rest_keywords_data_not_found: "No data available to show",
  rest_token_wise_data_not_found:
    "Your email not verified because of invalid token",
  rest_keyword_signup_otp_not_verified: "Signup OTP not verified",
  rest_keywords_otp_already_verified: "Otp verification already completed",
  rest_keywords_signature_upload: "Please upload your signature",
  rest_keywords_set_profile: "Please complete your profile",
  rest_keywords_industry_active_success: "Industry Active Successfull",
  rest_keywords_industry_inactive_success: "Industry Inactive Successfull",
  rest_keywords_faq_active_success: "Faq Active Successfull",
  rest_keywords_faq_inactive_success: "Faq Inactive Successfull",
  rest_keywords_user_active_success: "User Active Successfull",
  rest_keywords_user_inactive_success: "User Inactive Successfull",
  rest_keywords_user_already_exists: "User already exits",
  rest_contact_not_found: "Contact Details not found",
  rest_contact_list_found_success: "Contact list found successfully",
  rest_keywords_customer_active_success: "Customer Block Successfull",
  rest_keywords_customer_inactive_success: "Customer UnBlock Successfull",
  rest_country_add_successfully: "Country Add successfully",
  rest_country_error:
    "Oops!! something went wrong while country add, Please try again later",
  rest_country_list_found_success: "Country list found successfully",
  rest_country_updated_success: "Country updated successfully",
  rest_country_not_found: "Country not found",
  rest_keywords_mobile_not_found: "Mobile Number doesn't exist",
  rest_keywords_delete_country_success: "Country has been deleted successfully",
  rest_keywords_email_already_exist: "Oops! Email already exists",
  rest_keywords_newsletter_success:
    "You've successfully subscribed to our mailing list",
  rest_keywords_startup_permission_displayed:
    "Startup permissions are displayed successfully",
  rest_country_activate_success: "Country Actived Successfully",
  rest_country_deactivate_success: "Country Inactived Successfully",
  rest_newsletter_found_success: "Newsletter Subscriber list found succesfully",
  rest_keywords_otp_email_success:
    "Verification link has been sent to your email successfully",
  rest_keywords_otp_success:
    "We have sent you a otp in your mobile. please check your phone.",
  rest_keywords_email_sendingotp_success: "OTP sent to your email successfully",
  rest_notification_error:
    "Oops!! something went wrong while notfication add, Please try again later",
  rest_verification_error: "Verification Process Pending",
  rest_password_error:
    "Oops!! password went wrong while login, Please try again later",
  rest_keywords_invalid_request: "Invalid Request",
  rest_email_address: "Email you have provided does not exist. Please signup",
  rest_phone_number:
    "Phone Number you have provided does not exist. Please signup",
  rest_keywords_otp_email:
    "we have sent you a reset password link on your email",
  rest_keywords_invalid_otp_request:
    "Phone Number you have provided does not exist.",
  rest_keywords_invalid_forgot_otp_request: "Please don't include country code",
  rest_admin_error:
    "Oops!! something went wrong while employement add, Please try again later",
  rest_admin_email_not_found: "Email doesn't exist",

  rest_keywords_excel_upload_success: "Excel sheet uploaded successfully",
  rest_keywords_excel_upload_error:
    "Oops!! something went wrong while excel upload, Please try again later",

  // Admin details
  rest_keywords_admin_details_not_found: "Admin details not found",
  rest_keywords_admin_details_succ: "Admin details found successfully",
  rest_keywords_admin_details_updated_success:
    "Admin details updated successfully",

  rest_user_mobile_not_found: "Mobile number doesn't exists",
  rest_keywords_otp_sent_to_mobile:
    "OTP sent to your mobile number successfully",
  rest_keywords_otp_missmatch: "Please enter valid OTP code",
  rest_keywords_otp_verified_success: "OTP verified successfully",
  rest_keywords_otp_expired: "OTP has been expired, Please try again",
  rest_keywords_password_update_success:
    "Password has been changed successfully",
  rest_keywords_signup_success: "Signup successfully",
  rest_keywords_validation_error: "Please enter all the required fields",
  rest_keywords_profile_submitted_success:
    "Profile details submitted successfully",
  rest_keywords_userdetails_success: "User details fetched successfully",
  rest_keywords_otp_sent: "OTP sent successfully",
  rest_keywords_validation_error_email_mobile:
    "Either email or mobile_number with country_code is required",

  // CMS Page API
  rest_cms_page_not_found: "CMS page not found",
  rest_cms_page_success: "CMS page retrieved successfully",

  // FAQ API
  rest_faq_list_success: "FAQ list retrieved successfully",

  // Contact Us API
  rest_contact_us_success: "Contact us message submitted successfully",

  // Likes API
  rest_likes_list_success: "Likes list retrieved successfully",
  rest_keywords_books_success: "Books details fetched successfully",

  // Download API
  rest_download_success: "Content downloaded successfully",

  // Global Search API
  rest_global_search_success: "Search results retrieved successfully",

  // Downloaded Content API
  rest_downloaded_content_success: "Downloaded content retrieved successfully",

  // Notification APIs
  rest_notifications_success: "Notifications retrieved successfully",
  rest_notifications_marked_read: "All notifications marked as read",
  rest_notification_count_success: "Notification count retrieved successfully",
  rest_notifications_deleted: "All notifications deleted successfully",

  // Search APIs
  rest_search_success: "Search results retrieved successfully",
  rest_recent_searches_success: "Recent searches retrieved successfully",
  rest_search_not_found: "No search results found",
  rest_recent_searches_not_found: "No recent searches found",

  // Course APIs
  rest_courses_success: "Courses retrieved successfully",
  rest_courses_not_found: "No courses found",
  rest_course_not_found: "Course not found",

  // Category APIs
  rest_categories_success: "Categories retrieved successfully",
  rest_categories_not_found: "No categories found",

  // Lesson APIs
  rest_lessons_success: "Lessons retrieved successfully",
  rest_lessons_not_found: "No lessons found",

  // Slang APIs
  rest_slangs_success: "Slangs retrieved successfully",
  rest_slangs_not_found: "No slangs found",

  // FAQ APIs
  rest_faqs_success: "FAQs retrieved successfully",
  rest_faqs_not_found: "No FAQs found",

  // CMS Page APIs
  rest_cms_key_required: "CMS page key is required",
  rest_cms_page_success: "CMS page retrieved successfully",
  rest_cms_page_not_found: "CMS page not found",

  // Contact Us API
  rest_contact_us_success: "Your message has been submitted successfully",

  // Video Progress API
  rest_lesson_not_found: "Lesson not found",
  rest_video_progress_updated: "Video progress updated successfully",

  // Home Page API
  rest_home_page_success: "Home page data retrieved successfully",

  // Admin User Management
  rest_users_found_success: "Users retrieved successfully",
  rest_user_details_success: "User details retrieved successfully",
  rest_user_activated_success: "User activated successfully",
  rest_user_deactivated_success: "User deactivated successfully",
  rest_user_deleted_success: "User deleted successfully",

  // Admin Profile Management
  rest_admin_profile_success: "Admin profile retrieved successfully",
  rest_admin_profile_updated_success: "Profile details updated successfully",
  rest_keywords_admin_change_password_success: "Password changed successfully",
  rest_keywords_admin_old_password_incorrect: "Old password is incorrect",
  rest_keywords_admin_newold_password_similar:
    "New password cannot be same as old password",

  // Contact Us Management
  rest_contact_us_found_success: "Query entries retrieved successfully",
  rest_contact_us_not_found: "Query entry not found",
  rest_contact_us_status_updated: "Query status updated successfully",

  // SubAdmin Management
  rest_subadmin_created_success: "SubAdmin created successfully",
  rest_subadmin_updated_success: "SubAdmin updated successfully",
  rest_subadmins_found_success: "SubAdmins retrieved successfully",
  rest_subadmin_details_success: "SubAdmin details retrieved successfully",
  rest_subadmin_not_found: "SubAdmin not found",
  rest_subadmin_activated_success: "SubAdmin activated successfully",
  rest_subadmin_deactivated_success: "SubAdmin deactivated successfully",
  rest_subadmin_deleted_success: "SubAdmin deleted successfully",
  rest_mobile_already_exists: "Mobile number already exists",

  rest_title_already_exists: "Title already exists",
  rest_key_already_exists: "Key already exists",

  // Notification Management
  rest_notification_sent_success: "Notification sent successfully",
  rest_notifications_found_success: "Notifications retrieved successfully",
  rest_notification_details_success:
    "Notification details retrieved successfully",
  rest_notification_not_found: "Notification not found",

  // Country Codes
  rest_country_codes_found_success: "Country codes retrieved successfully",

  // S3 Credentials
  rest_s3_credentials_success: "S3 credentials retrieved successfully",

  rest_faq_not_found: "No FAQ'S available to show",

  // Edit Profile API Messages
  rest_keywords_email_already_exists:
    "Email already exists. Please try with different email",
  rest_keywords_mobile_already_exists:
    "Mobile number already exists. Please try with different mobile number",
  rest_keywords_profile_updated_success: "Profile updated successfully",

  // Dashboard Messages
  rest_dashboard_counts_success: "Dashboard counts retrieved successfully",
  rest_dashboard_list_found_success: "Dashboard data retrieved successfully",

  // Exam Messages
  rest_exam_not_found: "Exam not found",
  rest_exam_questions_uploaded: "Exam questions uploaded successfully",
  rest_file_not_found: "File not found in uploads folder",
  rest_exam_retrieved_success: "Exam retrieved successfully",
  rest_exam_attempt_submitted: "Exam attempt submitted successfully",
  rest_exam_id_missing: "Exam ID is missing in the file",
  rest_lives_status_success: "Lives status retrieved successfully",
  rest_invalid_lives_count: "Invalid lives count provided",
  rest_insufficient_lives: "Insufficient lives to deduct",
  rest_lives_deducted_success: "Lives deducted successfully",

  // Contact Us Messages
  rest_contact_us_submitted_success: "Query submitted successfully",

  rest_keywords_user_inactive_account:
    "Your account is inactive. Please contact the administrator",
  rest_social_id_already_exists:
    "This social account is already registered. Please login instead",
  rest_keywords_2fa_otp_sent:
    "Two-factor authentication OTP has been sent to your registered email/mobile",
  rest_keywords_account_blocked:
    "Your account has been blocked. Please contact the administrator",

  // Complete Profile Messages
  rest_keywords_guest_signup_success: "Guest signup successful",
  rest_keywords_complete_profile: "Please complete your profile to continue",
  rest_keywords_language_not_found: "Selected language not found",
  rest_keywords_purpose_not_found: "Selected learning purpose not found",
  rest_keywords_focus_not_found: "Selected learning focus not found",
  rest_keywords_skill_not_found: "Selected skill level not found",
  rest_keywords_practice_time_not_found: "Selected practice time not found",
  rest_keywords_avatar_not_found: "Selected avatar not found",
  rest_social_auth_user_cannot_reset_password:
    "Social authentication users cannot reset password. Please use your social login method",
  rest_guest_limit_exceeded:
    "Guest users can only watch one lesson video and complete one level. Please sign up to continue",
  rest_leaderboard_success: "Leaderboard retrieved successfully",
  rest_premium_required: "This feature is only available for premium users",

  // Admin Module Management
  rest_admin_modules_found_success: "Admin modules retrieved successfully",

  // Badge Management
  rest_badge_created_success: "Badge created successfully",
  rest_badge_updated_success: "Badge updated successfully",
  rest_badge_deleted_success: "Badge deleted successfully",
  rest_badge_not_found: "Badge not found",
  rest_badge_details_success: "Badge details retrieved successfully",
  rest_badge_head_exists: "Badge with this name already exists",
  rest_badges_found_success: "Badges retrieved successfully",
  rest_badge_activated_success: "Badge activated successfully",
  rest_badge_deactivated_success: "Badge deactivated successfully",
  rest_badge_range_overlap: "Badge range overlaps with an existing badge range",
  rest_badge_open_ended_exists: "An open-ended badge (no maximum value) already exists. Only one open-ended badge is allowed",
  rest_badge_invalid_range: "Minimum value must be less than maximum value",

  // Category Management
  rest_categories_found_success: "Categories retrieved successfully",
  rest_category_created_success: "Category created successfully",
  rest_category_updated_success: "Category updated successfully",
  rest_category_deleted_success: "Category deleted successfully",
  rest_category_not_found: "Category not found",
  rest_category_details_success: "Category details retrieved successfully",
  rest_category_name_exists: "Category with this name already exists",
  rest_category_activated_success: "Category activated successfully",
  rest_category_deactivated_success: "Category deactivated successfully",

  // Course Management
  rest_course_created_success: "Course created successfully",
  rest_course_updated_success: "Course updated successfully",
  rest_course_deleted_success: "Course deleted successfully",
  rest_course_not_found: "Course not found",
  rest_course_details_success: "Course details retrieved successfully",
  rest_course_name_exists: "Course with this name already exists",
  rest_courses_found_success: "Courses retrieved successfully",
  rest_course_activated_success: "Course activated successfully",
  rest_course_deactivated_success: "Course deactivated successfully",

  // Exam Management
  rest_exam_already_exists: "Exam already exists for this parent",
  rest_exam_created_success: "Exam created successfully",
  rest_exam_updated_success: "Exam updated successfully",
  rest_exam_deleted_success: "Exam deleted successfully",
  rest_exam_details_success: "Exam details retrieved successfully",
  rest_exams_found_success: "Exams retrieved successfully",
  rest_exam_activated_success: "Exam activated successfully",
  rest_exam_deactivated_success: "Exam deactivated successfully",

  // Lesson Management
  rest_lesson_created_success: "Lesson created successfully",
  rest_lesson_updated_success: "Lesson updated successfully",
  rest_lesson_deleted_success: "Lesson deleted successfully",
  rest_lesson_not_found: "Lesson not found",
  rest_lesson_details_success: "Lesson details retrieved successfully",
  rest_lesson_name_exists: "Lesson with this name already exists",
  rest_lesson_number_exists: "Lesson number already exists for this course",
  rest_lessons_found_success: "Lessons retrieved successfully",
  rest_lesson_activated_success: "Lesson activated successfully",
  rest_lesson_deactivated_success: "Lesson deactivated successfully",

  // Level Management
  rest_levels_found_success: "Levels retrieved successfully",

  // Question Management
  rest_question_added_success: "Question added successfully",
  rest_question_updated_success: "Question updated successfully",
  rest_question_deleted_success: "Question deleted successfully",
  rest_question_not_found: "Question not found",
  rest_question_details_success: "Question details retrieved successfully",
  rest_questions_found_success: "Questions retrieved successfully",
  rest_questions_order_updated: "Questions order updated successfully",

  // Slang Management
  rest_slang_created_success: "Slang created successfully",
  rest_slang_updated_success: "Slang updated successfully",
  rest_slang_deleted_success: "Slang deleted successfully",
  rest_slang_not_found: "Slang not found",
  rest_slang_details_success: "Slang details retrieved successfully",
  rest_slang_word_exists: "Slang word already exists",
  rest_slangs_found_success: "Slangs retrieved successfully",
  rest_slang_activated_success: "Slang activated successfully",
  rest_slang_deactivated_success: "Slang deactivated successfully",
  rest_slangs_uploaded_success: "Slangs uploaded successfully",

  // Dashboard
  rest_dashboard_list_found_success: "Dashboard data retrieved successfully",

  // Auth Module - Missing Keys
  rest_delete_reasons_found_success: "Delete reasons retrieved successfully",
  rest_keywords_error: "An error occurred",
  rest_keywords_user_change_password_success: "Password changed successfully",
  rest_keywords_user_invalid_credentials: "Invalid credentials provided",
  rest_keywords_userlogout_success: "Logged out successfully",
  rest_keywords_user_newold_password_similar:
    "New password cannot be the same as old password",
  rest_keywords_user_old_password_incorrect: "Current password is incorrect",
  rest_user_mobile_already_exists: "Mobile number already exists",
  rest_user_not_found: "User not found",

  // User Module - Missing Keys
  rest_already_spun_today: "You have already spun the wheel today",
  rest_badges_retrieved_success: "Badges retrieved successfully",
  rest_exam_completed: "Exam completed successfully",
  rest_language_stats_success: "Language statistics retrieved successfully",
  rest_level_details_success: "Level details retrieved successfully",
  rest_level_not_completed: "Level not completed yet",
  rest_level_not_found: "Level not found",
  rest_levels_retrieved_success: "Levels retrieved successfully",
  rest_life_added_success: "Life added successfully",
  rest_mark_question_success: "Question marked successfully",
  rest_max_lives_reached: "Maximum lives reached",
  rest_next_question_success: "Next question retrieved successfully",
  rest_no_questions_found: "No questions found",
  rest_no_reward_available: "No reward available for this level",
  rest_quiz_exited: "Quiz exited successfully",
  rest_reward_already_claimed: "Reward already claimed",
  rest_reward_claimed_success: "Reward claimed successfully",
  rest_spinning_wheel_success: "Spinning wheel data retrieved successfully",
  rest_spin_success: "Spin completed successfully",
  rest_wheel_option_not_found: "Wheel option not found",
};

export default en;
