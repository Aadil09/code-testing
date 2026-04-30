const ar = {
  accepted: "يجب قبول :attr",
  email: "يجب أن يكون :attr عنوان بريد إلكتروني صالح",
  exists: "الخيار المحدد :attr غير صالح",
  in: "الخيار المحدد :attr غير صالح",
  integer: "يجب أن يكون :attr عددًا صحيحًا",
  required: "حقل :attr مطلوب",
  required_if: "حقل :attr مطلوب عندما يكون :other هو :value",
  required_unless: "حقل :attr مطلوب ما لم يكن :other ضمن :values",

  // الرسائل العامة
  rest_keywords_success: "تم بنجاح!",
  rest_keywords_login_success: "تم تسجيل الدخول بنجاح!",
  rest_user_country_added_success: "تمت إضافة بلد المستخدم بنجاح",
  rest_email_already_verified: "تم التحقق من هذا البريد الإلكتروني مسبقاً!!",
  rest_forgot_pin_send_mail_success:
    "أرسلنا لك بريدًا إلكترونيًا، الرجاء التحقق وتغيير رقم التعريف",
  rest_keywords_send_mail_again_for_verification:
    "هذا الحساب موجود مسبقًا لكنه لم يُفعل، الرجاء التحقق من بريدك الإلكتروني وتفعيله",

  rest_keywords_nodata: "لم يتم العثور على بيانات!",
  rest_keywords_image_removed_success: "تمت إزالة الصورة بنجاح",
  rest_keywords_report_removed_success: "تمت إزالة التقرير بنجاح",

  rest_keywords_apikey_not_found: "يرجى تقديم مفتاح API",
  rest_admin_email_already_exists: "البريد الإلكتروني موجود مسبقًا",

  rest_admin_added_success: "تمت إضافة المشرف الفرعي بنجاح",

  rest_email_not_found: "البريد الإلكتروني غير موجود",
  rest_admin_updated_success: "تم تحديث المشرف الفرعي بنجاح",
  rest_changerequest_updated_success: "تم تحديث حالة طلب التغيير بنجاح",
  rest_keywords_delete_subadmin_success: "تم حذف المشرف الفرعي بنجاح",
  rest_subadmin_not_found: "المشرف الفرعي غير موجود",
  rest_keywords_invalid_api_key: "مفتاح API غير صالح",
  rest_contact_edit_success: "تم تحديث تفاصيل الاتصال بنجاح",
  rest_request_not_found: "طلب التغيير غير موجود",
  data_not_found_for_decryption: "البيانات غير موجودة لفك التشفير",
  rest_keywords_api_no_data: "عفوًا! لا توجد مثل هذه البيانات",
  rest_keywords_tokeninvalid: "الرمز المقدم غير صالح.",
  rest_keywords_token_in_valid: "الرمز المقدم غير صالح.",
  rest_changerequest_found_success: "تم العثور على قائمة طلبات التغيير بنجاح",
  rest_keywords_token_not_found: "يرجى تقديم الرمز",
  rest_keywords_invalidparam: "تم تقديم معلمات غير صالحة",
  rest_keywords_invalid_details: "يرجى إدخال تفاصيل صحيحة",
  rest_keywords_uploadfail: "فشل تحميل الصورة",
  rest_keywords_image_success: "تم تحميل صورة الملف الشخصي بنجاح.",
  rest_keywords_something_went_wrong: "عفوًا! حدث خطأ ما.",
  rest_keywords_invalid_logindetails: "يرجى إدخال بيانات تسجيل الدخول الصحيحة.",
  rest_signup_added_success:
    "تم التسجيل بنجاح، أرسلنا لك بريدًا إلكترونيًا، الرجاء التحقق من بريدك وتفعيله!!",
  rest_signup_data_not_found: "بيانات التسجيل غير موجودة",
  rest_keywords_user_signup_success:
    "تم التسجيل بنجاح، يرجى التحقق من بريدك الإلكتروني لتفعيله والدخول إلى التطبيق",
  rest_keywords_user_signup_failed: "فشل التسجيل، الرجاء المحاولة مرة أخرى",
  rest_keywords_email_notvalid_message:
    "يرجى إدخال البريد الإلكتروني وكلمة المرور بشكل صحيح",
  rest_keywords_failed_to_send_verification_email:
    "حدث خطأ أثناء إرسال بريد التفعيل، يرجى المحاولة لاحقًا.",
  rest_section_found_success: "تم عرض قائمة الأقسام بنجاح",

  rest_keywords_otp_verify: "يرجى التحقق من رسالة الهاتف وإدخال رمز OTP",
  rest_keywords_somethingwrong_sendingotp:
    "حدث خطأ أثناء إرسال OTP، يرجى المحاولة لاحقًا",
  rest_keywords_sendingotp_success: "تم إرسال OTP إلى رقم هاتفك بنجاح",
  rest_keywords_sendingotp_error: "لم يتم إرسال OTP بسبب مشكلة في الخادم",
  rest_keywords_investor_permission_displayed: "تم عرض صلاحيات المستثمر بنجاح",
  rest_keywords_invalid_username: "يرجى إدخال اسم مستخدم صالح.",
  rest_keywords_email_verified: "تم التحقق من بريدك الإلكتروني بنجاح",
  rest_keywords_investor_not_found: "المستثمر غير موجود",
  rest_keywords_accept_membership: "تم قبول العضوية بنجاح",
  rest_keywords_otp_verified: "تم التحقق من OTP بنجاح",
  rest_keywords_user_details_found_success:
    "تم العثور على تفاصيل المستخدم بنجاح",
  rest_keywords_user_details_not_found: "تفاصيل المستخدم غير موجودة",
  rest_keywords_startup_live_success: "تم تفعيل المشروع بنجاح",
  rest_keywords_startup_unlive_success: "تم إلغاء تفعيل المشروع بنجاح",
  rest_keywords_startup_published_success: "تم نشر المشروع بنجاح",
  rest_keywords_startup_unpublished_success: "تم إلغاء نشر المشروع بنجاح",
  rest_keywords_mobile_not_matches: "رقم الهاتف لا يطابق",
  rest_keywords_user_not_found: "المستخدم غير موجود",
  rest_section_update_success: "تم تحديث القسم بنجاح",
  rest_section_added_success: "تمت إضافة القسم بنجاح",
  rest_keywords_invalid_password: "يرجى إدخال كلمة مرور صحيحة",
  rest_keywords_password_update_error:
    "لم تتغير كلمة المرور بسبب مشكلة في الخادم",
  rest_keywords_password_update_failed: "فشل تحديث كلمة المرور",
  rest_keywords_password_not_match:
    "عفوًا، يجب أن تكون كلمة المرور الجديدة مطابقة للتأكيد",
  rest_keywords_startup_deals_success:
    "تم العثور على قائمة صفقات المشروع بنجاح",
  rest_keywords_startup_deals_not_found: "لم تُعثر على صفقات المشروع",
  rest_keywords_investors_docs_success:
    "شكرًا! لقد استلمنا بيانات KYC الخاصة بك. سيتم إعلامك عبر البريد عند التحقق منها.",
  rest_keywords_investors_docs_failed:
    "لم تُقدّم بيانات KYC. الرجاء المحاولة مرة أخرى.",
  rest_keywords_investor_update_success: "لقد تم نشر تحديث مشروعك بنجاح.",
  rest_investor_intents_displayed: "تم عرض تفاصيل نوايا المستثمر بنجاح.",
  rest_intent_not_found: "النية غير موجودة",
  rest_contribution_letter_success: "تم تحميل خطاب المساهمة بنجاح",
  rest_keywords_investor_contribution_displayed: "تم عرض خطاب المساهمة بنجاح",
  rest_intent_found: "لقد أبدى المستثمر نية في هذا المشروع مسبقًا",
  rest_intent_displayed: "تم عرض النية بنجاح",
  rest_keywords_investor_intent_already_done:
    "لقد أبدت نية في هذا المشروع مسبقًا",
  rest_keywords_inactive_accountby_admin: "حسابك غير نشط، يرجى الاتصال بالمشرف",
  rest_kyc_not_completed: "يرجى إكمال KYC قبل الاستثمار",
  rest_startup_intents_displayed: "تم عرض نوايا المشروع بنجاح",
  rest_startup_intents_not_found: "لم تُعثر على نوايا المشروع",
  rest_keywords_user_login_success: "تم الدخول بنجاح",
  rest_keywords_invalid_email: "يرجى إدخال بريد إلكتروني صحيح",
  rest_keywords_not_socialregister_user: "هذا الحساب الاجتماعي غير مسجل معنا",
  rest_keywords_userdetailsnot_found: "حدث خطأ ما، تفاصيل المستخدم مفقودة",
  rest_keywords_otp_sent_to_email:
    "تم إرسال OTP إلى بريدك الإلكتروني المسجل بنجاح.",
  rest_keywords_otp_not_sent: "لم يُرسل OTP، لوجود مشكلة في الخادم",
  rest_keywords_user_email_doesnot_exist:
    "البريد الإلكتروني الذي أدخلته غير موجود. يرجى التسجيل",
  rest_keywords_user_doesnot_exist:
    "البريد أو رقم الهاتف الذي أدخلته غير موجود. يرجى التسجيل",
  rest_keywords_user_Active_doesnot_exist:
    "المشرف قام بتعطيل الحساب، لا يمكن استخدامه.",
  rest_keywords_user_Block_doesnot_exist:
    "المشرف قام بحظر الحساب، لا يمكن استخدامه.",
  rest_keywords_user_email_not_verified:
    "بريدك الإلكتروني غير مفعل بعد. يرجى التفعيل",
  rest_deals_interested_success: "تم تمييز الصفقة كمهمة للاهتمام",
  rest_deals_pass_success: "تم تمييز الصفقة كغير مهتم بها",
  rest_keywords_changerequest_success: "تم إرسال التفاصيل بنجاح",
  rest_keywords_startup_bank_added_success: "تم تقديم تفاصيل البنك بنجاح",
  rest_keywords_file_not_uploaded: "لم يتم رفع الملف. يرجى المحاولة مرة أخرى",
  rest_keywords_file_uploaded_success: "تم رفع الملف بنجاح",
  rest_keywords_startup_bank_view: "تم عرض تفاصيل البنك بنجاح",
  rest_keywords_startup_bank_not_found: "لم يتم العثور على تفاصيل البنك",
  rest_keywords_user_mobile_not_verified:
    "رقم هاتفك غير مفعل بعد. يرجى التفعيل",
  rest_keywords_user_signedup_with_social:
    "لقد سجلت عن طريق حساب اجتماعي، الرجاء الدخول به.",
  rest_keywords_user_forgot_password_success:
    "تم إرسال بريد استعادة كلمة المرور بنجاح",
  rest_keywords_user_forgot_password_failed:
    "فشل إرسال البريد، يرجى المحاولة مرة أخرى.",
  rest_keywords_profile_update_success: "تم تحديث الملف الشخصي بنجاح.",
  rest_keywords_investor_update_success: "تم تحديث المستثمر بنجاح.",
  rest_email_already_exists:
    "البريد الإلكتروني موجود بالفعل. يرجى المحاولة ببريد آخر",
  rest_mobile_already_exists: "رقم الهاتف موجود بالفعل. يرجى المحاولة برقم آخر",
  // رسائل FAQ
  rest_faq_created_success: "تم إنشاء الأسئلة الشائعة بنجاح",
  rest_faq_updated_success: "تم تحديث الأسئلة الشائعة بنجاح",
  rest_faq_deleted_success: "تم حذف الأسئلة الشائعة بنجاح",
  rest_faq_not_found: "الأسئلة الشائعة غير موجودة",
  rest_faq_details_success: "تم العثور على تفاصيل الأسئلة الشائعة بنجاح",
  rest_faq_activated_success: "تم تنشيط الأسئلة الشائعة بنجاح",
  rest_faq_deactivated_success: "تم إلغاء تنشيط الأسئلة الشائعة بنجاح",
  rest_faqs_found_success: "تم العثور على قائمة الأسئلة الشائعة بنجاح",

  // رسائل صفحة النظام (CMS)
  rest_cms_page_not_found: "صفحة CMS غير موجودة",
  rest_cms_page_found_success: "تم العثور على صفحة CMS بنجاح",
  rest_cms_page_updated_success: "تم تحديث صفحة CMS بنجاح",

  // رسائل AirLive
  rest_airlive_created_success: "تم إنشاء جلسة AirLive بنجاح",
  rest_airlive_updated_success: "تم تحديث جلسة AirLive بنجاح",
  rest_airlive_deleted_success: "تم حذف جلسة AirLive بنجاح",
  rest_airlive_not_found: "جلسة AirLive غير موجودة",
  rest_airlive_details_success: "تم العثور على تفاصيل جلسة AirLive بنجاح",
  rest_airlive_activated_success: "تم تنشيط جلسة AirLive بنجاح",
  rest_airlive_deactivated_success: "تم إلغاء تنشيط جلسة AirLive بنجاح",
  rest_airlive_found_success:
    "تم العثور على قائمة جلسات AirLive بنجاح مع رقم هاتف مختلف",

  rest_username_already_exists:
    "اسم المستخدم موجود بالفعل. يرجى اختيار اسم مستخدم آخر",
  rest_dashboard_not_found: "لوحة التحكم غير موجودة",
  rest_dashboard_list_found_success: "تم العثور على قائمة لوحات التحكم بنجاح",
  rest_keywords_signature_update_success:
    "تم تحديث التوقيع بنجاح، الرجاء إكمال ملفك الشخصي.",
  rest_keywords_language_update_success: "تم تغيير اللغة بنجاح.",
  rest_keywords_countrylist_successfound: "تم العثور على قائمة الدول بنجاح",
  rest_keywords_countrylist_notfound: "لم يتم العثور على قائمة الدول",
  rest_keywords_country_found: "تم العثور على الدولة بنجاح",
  rest_keywords_user_old_password_incorrect:
    "يرجى إدخال كلمة المرور القديمة الصحيحة",
  rest_keywords_user_pin_incorrect: "لقد أدخلت رقم PIN غير صحيح",
  rest_keywords_user_curr_pin_incorrect:
    "لقد أدخلت الرقم السري الحالي بشكل خاطئ",
  rest_keywords_user_incorrect_login_pin: "لقد أدخلت رقم PIN غير صحيح",
  text_user_old_new_pin_same: "لا يمكن أن يكون رقم PIN الجديد مثل القديم",
  rest_keywords_basic_status_not_approved:
    "حسابك قيد المراجعة حالياً، يرجى الانتظار للموافقة",
  rest_keywords_user_email_not_verified_or_pin_not_set:
    "بريدك الإلكتروني غير مفعّل أو رقم PIN غير مضبوط",
  rest_keywords_user_email_not_verified: "يرجى تأكيد بريدك الإلكتروني",
  rest_keywords_document_asked_success: "تم إرسال طلب الوثائق بنجاح",
  rest_keywords_user_pin_not_set: "يرجى ضبط رقم PIN أولاً",
  rest_keywords_user_all_done: "لقد أنهيت الإعدادات يمكنك تسجيل الدخول الآن",
  rest_user_profile_update_succ: "تم تحديث الملف الشخصي بنجاح",
  rest_user_profile_update_fail: "فشل تحديث الملف الشخصي!",
  rest_keywords_user_newold_password_similar:
    "لا يمكن أن تكون كلمة المرور الجديدة مثل القديمة",
  rest_keywords_user_newretype_password_not_similar:
    "يجب أن تكون كلمة المرور الجديدة مطابقة لتأكيدها",
  rest_keywords_user_change_password_success: "تم تغيير كلمة المرور بنجاح",
  rest_keywords_user_create_password_success:
    "تم تعيين كلمة المرور الجديدة بنجاح.",
  rest_keywords_userdevice_infosuccess: "تم تحديث معلومات الجهاز بنجاح",
  rest_keywords_locationupdate_success: "تم تحديث الموقع بنجاح",
  rest_keywords_userlogout_success: "تم تسجيل الخروج بنجاح",
  rest_keywords_device_info_added: "تمت إضافة معلومات الجهاز بنجاح",
  rest_keywords_device_info_updated: "تم تحديث معلومات الجهاز بنجاح",
  rest_keywords_userdelete_success: "تم حذف الملف الشخصي بنجاح",
  rest_keywords_account_delete_success: "تم حذف حسابك بنجاح",
  rest_keywords_inserted_success: "تمت إضافة السجل بنجاح",
  rest_keywords_updated_success: "تم تحديث السجل بنجاح",
  rest_keywords_email_or_phone_not_valid:
    "لقد أدخلت بريدًا إلكترونيًا أو رقم هاتف غير صالح",
  rest_keywords_deleted_success: "تم حذف السجل بنجاح",
  rest_keywords_enter_at_least_one_interest: "يرجى اختيار مجال واحد على الأقل",
  rest_keywords_language_detailsnot_found: "حدث خطأ ما، تفاصيل اللغة مفقودة",
  rest_keywords_language_details_found: "تم العثور على تفاصيل اللغة بنجاح",
  rest_keywords_add_interest_success: "تمت إضافة الاهتمام بنجاح.",
  rest_keywords_add_interest_fail: "عذرًا! لم تتم إضافة الاهتمام",
  rest_keywords_edit_interest_success: "تم تحديث الاهتمام بنجاح.",
  rest_keywords_delete_interest_success: "تم حذف الاهتمام بنجاح.",
  rest_keywords_delete_interest_fail: "عذرًا! لم يتم حذف الاهتمام.",
  rest_keywords_interest_data_successfound:
    "تم العثور على تفاصيل الاهتمام بنجاح.",
  rest_keywords_delete_language_success: "تم حذف تفاصيل اللغة بنجاح",
  rest_keywords_delete_user_success: "تم حذف المستخدم بنجاح",
  rest_keywords_delete_industry_success: "تم حذف المجال بنجاح",
  rest_keywords_delete_faq_success: "تم حذف الأسئلة الشائعة بنجاح",
  rest_keywords_delete_contact_success: "تم حذف تفاصيل الاتصال بنجاح",
  rest_using_social_type: "باستخدام",
  rest_keywords_add_sub_admin_success: "تمت إضافة المشرف الفرعي بنجاح.",
  rest_keywords_add_sub_admin_fail: "عذرًا! لم تتم إضافة معلومات المشرف الفرعي",
  rest_keywords_edit_sub_admin_success: "تم تحديث مشرف فرعي بنجاح.",
  rest_keywords_delete_sub_admin_success: "تم حذف المشرف الفرعي بنجاح.",
  rest_keywords_delete_startup_success: "تم حذف المشروع بنجاح",
  rest_startup_not_found: "المشروع غير موجود",
  rest_startup_mandate_success: "تم إرسال تفويض المشروع بنجاح",
  rest_keywords_mandate_removed_success: "تم إزالة تفويض المشروع بنجاح",
  rest_keywords_mandate_success: "تم إرسال تفويض المشروع بنجاح",
  rest_keywords_document_upload_success: "تم رفع التقارير بنجاح",
  rest_keywords_startup_documents_view_success:
    "تم عرض قائمة مستندات المشروع بنجاح",
  rest_keywords_startup_documents_asked_success:
    "تم عرض قائمة المستندات المطلوبة للمشروع بنجاح",
  rest_startup_report_not_found: "لا توجد تقارير",
  rest_keywords_startup_update_view_success: "تم عرض تحديث المشروع بنجاح",
  rest_keywords_startup_block_success: "تم حظر المشروع بنجاح",
  rest_startup_update_not_found: "تحديث المشروع غير موجود",
  rest_keywords_startup_unblock_success: "تم رفع الحظر عن المشروع بنجاح",
  rest_startup_list_found_success: "تم عرض قائمة المشاريع بنجاح",
  rest_startup_details_found_success: "تم عرض تفاصيل المشروع بنجاح",
  rest_keywords_delete_sub_admin_fail: "عذرًا! لم يتم حذف المشرف الفرعي.",
  rest_keywords_sub_admin_details_found:
    "تم العثور على تفاصيل المشرف الفرعي بنجاح",
  rest_keywords_sub_admin_detailsnot_found:
    "حدث خطأ ما، تفاصيل المشرف الفرعي مفقودة",
  rest_recordind_added_success: "تم إنشاء المنشور بنجاح",
  rest_recordind_updated_success: "تم تحديث المنشور بنجاح",
  rest_industry_updated_success: "تم تحديث المجال بنجاح",
  rest_faq_updated_success: "تم تحديث الأسئلة الشائعة بنجاح",
  rest_keywords_add_setting_value_success: "تمت إضافة قيمة الإعداد بنجاح.",
  rest_keywords_add_setting_value_fail: "عذرًا! لم تتم إضافة قيمة الإعداد",
  rest_keywords_setting_value_details_found:
    "تم العثور على تفاصيل الإعداد بنجاح",
  rest_keywords_setting_value_detailsnot_found:
    "حدث خطأ ما، تفاصيل الإعداد مفقودة",
  rest_keywords_setting_value_update_success: "تم تحديث قيمة الإعداد بنجاح.",
  rest_keywords_update_predefind_status: "تم تغيير الحالة الافتراضية",
  rest_keywords_update_predefind_status_fail: "تعذر تغيير الحالة الافتراضية",
  rest_file_does_not_exist: "الملف غير موجود",
  file_uploaded_successfully: "تم تحميل الملف بنجاح",
  rest_account_locked: "حسابك مقفل مؤقتًا",
  rest_keywords_startup_approval_accept: "تمت الموافقة على المشروع بنجاح",
  rest_keywords_startup_approval_reject: "تم رفض المشروع بنجاح",
  rest_exceed_limit_for_phone_number_device_wise:
    "عذرًا! لقد تجاوزت الحد المسموح به اليوم، يُرجى المحاولة لاحقًا",
  rest_keywords_user_feedback_succ: "تم إرسال ملاحظاتك بنجاح",
  rest_keywords_user_feedback_fail: "فشل إرسال الملاحظات!",
  rest_keywords_company_approval_accept: "تمت الموافقة على الشركة بنجاح",
  rest_keywords_company_approval_reject: "تم رفض الشركة بنجاح",
  rest_user_not_found: "المستخدم غير موجود",
  rest_industry_not_found: "المجال غير موجود",
  rest_faq_not_found: "الأسئلة الشائعة غير موجودة",
  rest_JWT_token_not_generated:
    "عفوًا!! لم يتم إنشاء رمز JWT لذا لم يتم التحقق",
  rest_JWT_token_not_verified: "عفوًا!! لم يتم التحقق من رمز JWT",
  rest_data_not_getting_after_apple_verify_token:
    "عفوًا!! لم تُعثر على بيانات بعد التحقق من التوكن",
  rest_keywords_duplicate_license_no:
    "يوجد حساب مسجل بهذا الرقم الترخيصي بالفعل",
  rest_signup_error:
    "عفوًا!! حدث خطأ أثناء التسجيل، يرجى المحاولة مرة أخرى لاحقًا",
  rest_bank_details_error:
    "عفوًا!! حدث خطأ أثناء إضافة تفاصيل البنك، يرجى المحاولة مرة أخرى لاحقًا",
  rest_inustry_add_successfully: "تمت إضافة المجال بنجاح",
  rest_inustry_error:
    "عفوًا!! حدث خطأ أثناء إضافة المجال، يرجى المحاولة مرة أخرى لاحقًا",
  rest_faqs_add_successfully: "تمت إضافة الأسئلة الشائعة بنجاح",
  rest_faqs_error:
    "عفوًا!! حدث خطأ أثناء إضافة الأسئلة الشائعة، يرجى المحاولة مرة أخرى لاحقًا",
  rest_keywords_something_wrong: "عفوًا!! حدث خطأ ما...",
  rest_login_error:
    "عفوًا!! حدث خطأ أثناء تسجيل الدخول، يرجى المحاولة مرة أخرى",
  rest_invali_code_enter_in_code: "لقد أدخلت رمزًا غير صالح",
  rest_incorrect_current_password:
    "لقد أدخلت كلمة المرور الحالية بشكل خاطئ، يرجى إدخال الصحيحة",
  rest_keywords_entered_incorrect_email_admin:
    "البريد الذي أدخلته غير موجود، يرجى إدخال بريد إلكتروني صحيح",
  rest_admin_not_found: "المسؤول غير موجود",
  rest_feedback_success: "تم إرسال ملاحظاتك بنجاح",
  rest_isabel_age_groups_list_found_success:
    "تم العثور على فئات عمر إيزابيل بنجاح",
  rest_isabel_regions_list_found_success: "تم العثور على مناطق إيزابيل بنجاح",
  rest_isabel_pregnancy_options_found_success:
    "تم العثور على خيارات الحمل لإيزابيل بنجاح",
  rest_ranked_differential_diagnoses_found_success:
    "تم العثور على قائمة التشخيصات التفريقية بنجاح",
  rest_keywords_page_content_update_success: "تم تحديث محتوى الصفحة بنجاح",
  rest_keywords_page_content_added_success: "تمت إضافة محتوى الصفحة بنجاح",
  rest_users_list_found_success: "تم العثور على قائمة المستخدمين بنجاح",
  rest_industry_list_found_success: "تم عرض قائمة المجالات بنجاح",
  rest_faq_list_found_success: "تم عرض قائمة الأسئلة الشائعة بنجاح",
  rest_feedback_list_found_success: "تم عرض قائمة الملاحظات بنجاح",

  rest_investor_not_found: "المستثمر غير موجود",
  rest_investors_found_success: "تم العثور على المستثمرين بنجاح",
  rest_user_found_success: "تم العثور على المستخدم بنجاح",
  rest_country_found_success: "تم العثور على تفاصيل البلد بنجاح",
  rest_keywords_user_email_doesnot_exists: "البريد الذي أدخلته غير موجود",
  rest_keywords_user_invalid_credentials: "بيانات اعتماد غير صحيحة",
  rest_keywords_kyc_success: "تمت الموافقة على حالة KYC للمستثمر بنجاح",
  rest_keywords_investor_sections_not_found: "لا توجد أقسام للعرض",
  rest_keywords_investor_sections_success: "تم العثور على الأقسام بنجاح",
  rest_keywords_investor_dashboard_success: "تم عرض تفاصيل لوحة المستثمر بنجاح",
  rest_keywords_investor_dashboard_not_found: "تفاصيل لوحة المستثمر غير موجودة",
  rest_keywords_kyc_not_verified_success: "تم رفض حالة KYC للمستثمر بنجاح",
  rest_kyc_list_found_success: "تم العثور على قائمة KYC للمستثمرين بنجاح",
  rest_keywords_investor_intent_success: "تم ارسال رغبتك للاستثمار بنجاح",
  rest_intent_list_found_success: "تم العثور على قائمة نوايا المستثمرين بنجاح",

  rest_keywords_investor_block_success: "تم حظر المستثمر بنجاح",
  rest_user_email_already_exists:
    "البريد الإلكتروني موجود مسبقًا. يرجى المحاولة ببريد آخر",
  rest_user_mobile_already_exists:
    "رقم الهاتف موجود مسبقًا. يرجى المحاولة برقم آخر",
  rest_notification_sent_success: "تم إرسال الإشعار بنجاح",
  rest_notification_sent_error: "لم يتم إرسال الإشعار، بسبب مشكلة في الخادم",
  rest_keywords_investor_add_success: "تم إنشاء حسابك بنجاح",
  rest_footer_found_success: "تم عرض تفاصيل التذييل بنجاح",
  rest_keywords_startup_add_success: "تم إرسال بياناتك بنجاح",
  rest_keywords_investor_add_error: "لم تُرسل بياناتك، يرجى المحاولة مرة أخرى",
  rest_keywords_investor_unblock_success: "تم رفع الحظر عن المستثمر بنجاح",
  rest_contact_add_success: "تم إرسال التفاصيل بنجاح",
  rest_news_added_success: "تمت إضافة الأخبار بنجاح",
  rest_news_added_error: "لم تُضف الأخبار. يرجى المحاولة مرة أخرى",
  rest_news_update_success: "تم تحديث الأخبار بنجاح",
  rest_news_found_success: "تم عرض قائمة الأخبار بنجاح",
  rest_news_displayed_success: "تم عرض تفاصيل الأخبار بنجاح",
  rest_keywords_testimonial_active_success: "تم تنشيط التوصية بنجاح",
  rest_keywords_news_active_success: "تم تنشيط الأخبار بنجاح",
  rest_keywords_news_inactive_success: "تم إلغاء تنشيط الأخبار بنجاح",
  rest_news_found_success: "تم عرض الأخبار بنجاح",
  rest_keywords_testimonial_inactive_success: "تم إلغاء تنشيط التوصية بنجاح",
  rest_keywords_delete_testimonial_success: "تم حذف التوصية بنجاح",
  rest_keywords_delete_news_success: "تم حذف الأخبار بنجاح",
  rest_news_not_found: "الأخبار غير موجودة",
  rest_keywords_delete_section_success: "تم حذف القسم بنجاح",
  rest_section_not_found: "تفاصيل القسم غير موجودة",
  rest_testimonial_not_found: "التوصية غير موجودة",
  rest_keywords_investor_accept_success: "تمت الموافقة على المستثمر بنجاح",
  rest_keywords_investor_reject_success: "تم رفض المستثمر بنجاح",
  rest_keywords_visible_success: "تم جعل الحقل مرئيًا بنجاح",
  rest_keywords_invisible_success: "تم جعل الحقل غير مرئي بنجاح",
  rest_forgot_password_mail_not_sent_error:
    "عفوًا!! حدث خطأ أثناء إرسال البريد لإعادة تعيين كلمة المرور، يرجى المحاولة لاحقًا",
  rest_forgot_password_mail_sent_success:
    "لقد أرسلنا رمز OTP إلى بريدك الإلكتروني لإنشاء كلمة مرور جديدة، يرجى التحقق من بريدك.",
  rest_signup_mail_not_sent_error:
    "عفوًا!! حدث خطأ أثناء إنشاء حسابك، يرجى المحاولة لاحقاً",
  rest_startup_basic_status_not_approved: "عفوًا! موافقتك لا تزال قيد الانتظار",
  rest_token_not_exist: "عفوًا!! حدث خطأ مع التوكن",
  rest_otp_not_exist: "عفوًا!! حدث خطأ مع رمز OTP",
  rest_keywords_email_otp_missmatch: "يرجى إدخال رمز OTP صالح",
  rest_keywords_email_missmatch: "يرجى إدخال بريد إلكتروني صالح",
  rest_keywords_phone_number_missmatch:
    "يرجى إدخال رمز OTP صالح أو رقم هاتف صالح",
  rest_keywords_data_not_found: "لا توجد بيانات لعرضها",
  rest_token_wise_data_not_found:
    "بريدك الإلكتروني غير مفعل بسبب توكن غير صالح",
  rest_keyword_signup_otp_not_verified: "رمز OTP للتسجيل لم يُفعّل",
  rest_keywords_otp_already_verified: "تم التحقق من OTP مسبقًا",
  rest_keywords_signature_upload: "يرجى رفع توقيعك",
  rest_keywords_set_profile: "يرجى إكمال ملفك الشخصي",
  rest_keywords_industry_active_success: "تم تفعيل المجال بنجاح",
  rest_keywords_industry_inactive_success: "تم إلغاء تفعيل المجال بنجاح",
  rest_keywords_faq_active_success: "تم تفعيل الأسئلة الشائعة بنجاح",
  rest_keywords_faq_inactive_success: "تم إلغاء تفعيل الأسئلة الشائعة بنجاح",
  rest_keywords_user_active_success: "تم تفعيل المستخدم بنجاح",
  rest_keywords_user_inactive_success: "تم تعطيل المستخدم بنجاح",
  rest_keywords_user_already_exists: "المستخدم موجود بالفعل",
  rest_contact_not_found: "تفاصيل الاتصال غير موجودة",
  rest_contact_list_found_success: "تم العثور على قائمة جهات الاتصال بنجاح",
  rest_keywords_customer_active_success: "تم تفعيل العميل بنجاح",
  rest_keywords_customer_inactive_success: "تم إلغاء تفعيل العميل بنجاح",
  rest_country_add_successfully: "تمت إضافة البلد بنجاح",
  rest_country_error: "عفوًا!! حدث خطأ أثناء إضافة البلد، يرجى المحاولة لاحقًا",
  rest_country_list_found_success: "تم العثور على قائمة الدول بنجاح",
  rest_country_updated_success: "تم تحديث البلد بنجاح",
  rest_country_not_found: "الدولة غير موجودة",
  rest_keywords_mobile_not_found: "رقم الهاتف غير موجود",
  rest_keywords_delete_country_success: "تم حذف الدولة بنجاح",
  rest_keywords_email_already_exist: "عفوًا! البريد الإلكتروني موجود مسبقًا",
  rest_keywords_newsletter_success: "تم الاشتراك في القائمة البريدية بنجاح",
  rest_keywords_startup_permission_displayed: "تم عرض صلاحيات المشروع بنجاح",
  rest_country_activate_success: "تم تفعيل الدولة بنجاح",
  rest_country_deactivate_success: "تم تعطيل الدولة بنجاح",
  rest_newsletter_found_success: "تم العثور على قائمة المشتركين بنجاح",
  rest_keywords_otp_email_success:
    "تم إرسال رابط التحقق إلى بريدك الإلكتروني بنجاح",
  rest_keywords_otp_success:
    "أرسلنا لك رمز OTP في هاتفك، يرجى التحقق من هاتفك.",
  rest_keywords_email_sendingotp_success:
    "تم إرسال OTP إلى بريدك الإلكتروني بنجاح",
  rest_notification_error:
    "عفوًا!! حدث خطأ أثناء إضافة الإشعار، يرجى المحاولة لاحقًا",
  rest_verification_error: "عملية التحقق معطلة",
  rest_password_error:
    "عفوًا!! كلمة المرور حدث بها خطأ أثناء تسجيل الدخول، يرجى المحاولة لاحقًا",
  rest_keywords_invalid_request: "طلب غير صالح",
  rest_email_address: "البريد الإلكتروني الذي أدخلته غير موجود. يرجى التسجيل",
  rest_phone_number: "رقم الهاتف الذي أدخلته غير موجود. يرجى التسجيل",
  rest_keywords_otp_email:
    "لقد أرسلنا لك رابط إعادة تعيين كلمة المرور عبر بريدك الإلكتروني",
  rest_keywords_invalid_otp_request: "رقم الهاتف الذي أدخلته غير موجود.",
  rest_keywords_invalid_forgot_otp_request: "يرجى عدم تضمين رمز الدولة",
  rest_admin_error: "عفوًا!! حدث خطأ أثناء إضافة الموظّف، يرجى المحاولة لاحقًا",

  rest_testimonial_added_success: "تمت إضافة التوصية بنجاح",
  rest_testimonial_added_error:
    "عفوًا!! حدث خطأ أثناء إضافة التوصية، يرجى المحاولة لاحقًا",
  rest_testimonial_update_success: "تم تحديث التوصية بنجاح",
  rest_testimonials_found_success: "تم عرض قائمة التوصيات بنجاح",

  // وحدة الكتب
  rest_books_added_success: "تمت إضافة الكتاب بنجاح",
  rest_books_updated_success: "تم تحديث الكتاب بنجاح",
  rest_books_not_found: "الكتاب غير موجود",
  rest_books_found_success: "تم عرض تفاصيل الكتاب بنجاح",
  rest_books_list_found_success: "تم عرض قائمة الكتب بنجاح",
  rest_books_deleted_success: "تم حذف الكتاب بنجاح",
  rest_books_active_success: "تم تنشيط الكتاب بنجاح",
  rest_books_inactive_success: "تم تعطيل الكتاب بنجاح",

  rest_admin_email_not_found: "البريد الإلكتروني غير موجود",

  rest_keywords_excel_upload_success: "تم رفع ملف إكسل بنجاح",
  rest_keywords_excel_upload_error:
    "عفوًا!! حدث خطأ أثناء رفع ملف إكسل، يرجى المحاولة لاحقًا",

  // تفاصيل المشرف
  rest_keywords_admin_details_not_found: "تفاصيل المشرف غير موجودة",
  rest_keywords_admin_details_succ: "تم العثور على تفاصيل المشرف بنجاح",
  rest_keywords_admin_details_updated_success: "تم تحديث تفاصيل المشرف بنجاح",

  // إدارة الفئات
  rest_categories_list_found_success: "تم العثور على قائمة الفئات بنجاح",
  rest_category_not_found: "الفئة غير موجودة",
  rest_category_found_success: "تم العثور على تفاصيل الفئة بنجاح",
  rest_keywords_delete_category_success: "تم حذف الفئة بنجاح",
  rest_keywords_category_active_success: "تم تفعيل الفئة بنجاح",
  rest_keywords_category_inactive_success: "تم تعطيل الفئة بنجاح",
  rest_category_has_subcategories:
    "لا يمكن حذف الفئة لأنها تحتوي على فئات فرعية",
  rest_categories_added_success: "تمت إضافة الفئة بنجاح",
  rest_categories_updated_success: "تم تحديث الفئة بنجاح",
  rest_category_parent_not_found: "الفئة الأصلية غير موجودة",

  rest_user_mobile_not_found: "رقم الهاتف غير موجود",
  rest_keywords_otp_sent_to_mobile: "تم إرسال OTP إلى رقم هاتفك بنجاح",
  rest_keywords_otp_missmatch: "يرجى إدخال رمز OTP صالح",
  rest_keywords_otp_verified_success: "تم التحقق من OTP بنجاح",
  rest_keywords_otp_expired: "انتهت صلاحية OTP، الرجاء المحاولة مرة أخرى",
  rest_keywords_password_update_success: "تم تغيير كلمة المرور بنجاح",
  rest_keywords_signup_success: "تم التسجيل بنجاح",
  rest_keywords_validation_error: "يرجى إدخال جميع الحقول المطلوبة",
  rest_keywords_profile_submitted_success: "تم إرسال تفاصيل الملف الشخصي بنجاح",
  rest_keywords_userdetails_success: "تم جلب تفاصيل المستخدم بنجاح",
  rest_keywords_otp_sent: "تم إرسال OTP بنجاح",
  rest_keywords_validation_error_email_mobile:
    "البريد الإلكتروني أو رقم الهاتف مع رمز الدولة مطلوب",

  // واجهات الكتاب
  rest_book_not_found: "الكتاب غير موجود",
  rest_book_liked_success: "تم الإعجاب بالكتاب بنجاح",
  rest_book_unliked_success: "تم إلغاء الإعجاب بالكتاب بنجاح",

  // واجهة الطريق المقدس
  rest_sacred_path_not_found: "الطريق المقدس غير موجود",

  // واجهة صفحة CMS
  rest_cms_page_not_found: "صفحة CMS غير موجودة",
  rest_cms_page_success: "تم استرجاع صفحة CMS بنجاح",

  // واجهة FAQ
  rest_faq_list_success: "تم استرجاع قائمة الأسئلة الشائعة بنجاح",

  // تواصل معنا
  rest_contact_us_success: "تم إرسال رسالة تواصل معنا بنجاح",

  // واجهة الإعجابات
  rest_likes_list_success: "تم استرجاع قائمة الإعجابات بنجاح",
  rest_keywords_books_success: "تم جلب تفاصيل الكتب بنجاح",

  // تنزيل المحتوى
  rest_download_success: "تم تنزيل المحتوى بنجاح",

  // بحث عام
  rest_global_search_success: "تم استرجاع نتائج البحث بنجاح",

  // المحتوى الذي تم تنزيله
  rest_downloaded_content_success: "تم استرجاع المحتوى الذي تم تنزيله بنجاح",

  // الإشعارات
  rest_notifications_success: "تم استرجاع الإشعارات بنجاح",
  rest_notifications_marked_read: "تم تعليم جميع الإشعارات كمقروءة",
  rest_notification_count_success: "تم استرجاع عدد الإشعارات بنجاح",
  rest_notifications_deleted: "تم حذف جميع الإشعارات بنجاح",

  // واجهات البحث
  rest_search_success: "تم استرجاع نتائج البحث بنجاح",
  rest_recent_searches_success: "تم استرجاع عمليات البحث الأخيرة بنجاح",
  rest_search_not_found: "لم يتم العثور على نتائج بحث",
  rest_recent_searches_not_found: "لا توجد عمليات بحث حديثة",

  // واجهات الدورات
  rest_courses_success: "تم استرجاع الدورات بنجاح",
  rest_courses_not_found: "لم يتم العثور على دورات",
  rest_course_not_found: "لم يتم العثور على الدورة",

  // واجهات الفئات
  rest_categories_success: "تم استرجاع الفئات بنجاح",
  rest_categories_not_found: "لم يتم العثور على فئات",

  // واجهات الدروس
  rest_lessons_success: "تم استرجاع الدروس بنجاح",
  rest_lessons_not_found: "لم يتم العثور على دروس",

  // واجهات العامية
  rest_slangs_success: "تم استرجاع العامية بنجاح",
  rest_slangs_not_found: "لم يتم العثور على عامية",

  // واجهات الأسئلة الشائعة
  rest_faqs_success: "تم استرجاع الأسئلة الشائعة بنجاح",
  rest_faqs_not_found: "لم يتم العثور على أسئلة شائعة",

  // واجهات صفحات CMS
  rest_cms_key_required: "مفتاح صفحة CMS مطلوب",
  rest_cms_page_success: "تم استرجاع صفحة CMS بنجاح",
  rest_cms_page_not_found: "صفحة CMS غير موجودة",

  // تواصل معنا
  rest_contact_us_success: "تم إرسال رسالتك بنجاح",

  // واجهة تقدم الفيديو
  rest_lesson_not_found: "الدرس غير موجود",
  rest_video_progress_updated: "تم تحديث تقدم الفيديو بنجاح",

  // واجهة الصفحة الرئيسية
  rest_home_page_success: "تم استرجاع بيانات الصفحة الرئيسية بنجاح",

  // إدارة المستخدمين للمشرف
  rest_users_found_success: "تم استرجاع المستخدمين بنجاح",
  rest_user_details_success: "تم استرجاع تفاصيل المستخدم بنجاح",
  rest_user_activated_success: "تم تفعيل المستخدم بنجاح",
  rest_user_deactivated_success: "تم تعطيل المستخدم بنجاح",
  rest_user_deleted_success: "تم حذف المستخدم بنجاح",

  // إدارة ملف المشرف
  rest_admin_profile_success: "تم استرجاع ملف المشرف بنجاح",
  rest_admin_profile_updated_success: "تم تحديث تفاصيل الملف بنجاح",
  rest_keywords_admin_change_password_success: "تم تغيير كلمة المرور بنجاح",
  rest_keywords_admin_old_password_incorrect: "كلمة المرور القديمة غير صحيحة",
  rest_keywords_admin_newold_password_similar:
    "لا يمكن أن تكون كلمة المرور الجديدة مثل القديمة",

  // إدارة تواصل معنا
  rest_contact_us_found_success: "تم استرجاع رسائل تواصل معنا بنجاح",
  rest_contact_us_not_found: "رسالة تواصل معنا غير موجودة",
  rest_contact_us_status_updated: "تم تحديث حالة تواصل معنا بنجاح",

  // إدارة SubAdmin
  rest_subadmin_created_success: "تم إنشاء SubAdmin بنجاح",
  rest_subadmin_updated_success: "تم تحديث SubAdmin بنجاح",
  rest_subadmins_found_success: "تم استرجاع SubAdmins بنجاح",
  rest_subadmin_details_success: "تم استرجاع تفاصيل SubAdmin بنجاح",
  rest_subadmin_not_found: "SubAdmin غير موجود",
  rest_subadmin_activated_success: "تم تفعيل SubAdmin بنجاح",
  rest_subadmin_deactivated_success: "تم تعطيل SubAdmin بنجاح",
  rest_subadmin_deleted_success: "تم حذف SubAdmin بنجاح",
  rest_mobile_already_exists: "رقم الهاتف موجود مسبقًا",

  rest_subadmin_created_success: "تم إنشاء SubAdmin بنجاح",
  rest_subadmin_updated_success: "تم تحديث SubAdmin بنجاح",
  rest_subadmins_found_success: "تم استرجاع SubAdmins بنجاح",
  rest_subadmin_details_success: "تم استرجاع تفاصيل SubAdmin بنجاح",
  rest_subadmin_not_found: "SubAdmin غير موجود",
  rest_subadmin_activated_success: "تم تفعيل SubAdmin بنجاح",
  rest_subadmin_deactivated_success: "تم تعطيل SubAdmin بنجاح",
  rest_subadmin_deleted_success: "تم حذف SubAdmin بنجاح",
  rest_mobile_already_exists: "رقم الهاتف موجود مسبقًا",
  rest_name_already_exists: "الاسم موجود مسبقًا",
  rest_invalid_category_ids: "تم تقديم معرفات فئة غير صالحة",
  rest_invalid_tag_ids: "تم تقديم معرفات وسم غير صالحة",

  rest_title_already_exists: "العنوان موجود مسبقًا",
  rest_key_already_exists: "المفتاح موجود مسبقًا",

  rest_notification_sent_success: "تم إرسال الإشعار بنجاح",
  rest_notifications_found_success: "تم استرجاع الإشعارات بنجاح",
  rest_notification_details_success: "تم استرجاع تفاصيل الإشعار بنجاح",
  rest_notification_not_found: "الإشعار غير موجود",

  rest_country_codes_found_success: "تم استرجاع رموز الدول بنجاح",

  rest_s3_credentials_success: "تم استرجاع بيانات اعتماد S3 بنجاح",

  rest_faq_not_found: "لا توجد أسئلة شائعة لعرضها",

  rest_keywords_user_name_already_exists:
    "اسم المستخدم موجود مسبقًا. يرجى المحاولة باسم مختلف",
  rest_keywords_email_already_exists:
    "البريد الإلكتروني موجود مسبقًا. يرجى المحاولة ببريد آخر",
  rest_keywords_mobile_already_exists:
    "رقم الهاتف موجود مسبقًا. يرجى المحاولة برقم آخر",
  rest_keywords_invalid_exploration_ids: "تم تقديم معرفات استكشاف غير صالحة",
  rest_keywords_invalid_mind_state_ids: "تم تقديم معرفات حالة ذهنية غير صالحة",
  rest_keywords_profile_updated_success: "تم تحديث الملف الشخصي بنجاح",

  rest_explorations_found_success: "تم استرجاع الاستكشافات بنجاح",
  rest_mindstates_found_success: "تم استرجاع الحالات الذهنية بنجاح",
  rest_country_codes_found_success: "تم استرجاع رموز الدول بنجاح",

  rest_keywords_invalid_tag_type: "نوع الوسم المقدم غير صالح",
  rest_failed_decrypt_date: "فشل فك تشفير البيانات",

  rest_property_created_success: "تم إنشاء العقار بنجاح",
  rest_property_updated_success: "تم تحديث العقار بنجاح",
  rest_properties_found_success: "تم استرجاع العقارات بنجاح",
  rest_property_details_success: "تم استرجاع تفاصيل العقار بنجاح",
  rest_property_not_found: "العقار غير موجود",
  rest_property_activated_success: "تم تفعيل العقار بنجاح",
  rest_property_deactivated_success: "تم تعطيل العقار بنجاح",
  rest_property_deleted_success: "تم حذف العقار بنجاح",

  rest_property_trending_activated_success: "تم إضافة العقار كـ trending",
  rest_property_trending_deactivated_success: "تم إزالة العقار من trending",

  rest_invalid_referral_code: "رمز إحالة غير صالح",

  rest_property_added_to_wishlist: "تمت إضافة العقار إلى المفضلة بنجاح",
  rest_property_removed_from_wishlist: "تمت إزالة العقار من المفضلة بنجاح",
  rest_property_wishlist_success: "تم استرجاع قائمة المفضلة للعقارات بنجاح",
  rest_keywords_user_inactive_account: "حسابك غير نشط. يرجى التواصل مع المسؤول",
  rest_keywords_2fa_otp_sent:
    "تم إرسال رمز المصادقة الثنائية إلى بريدك الإلكتروني/هاتفك المسجل",
  rest_keywords_account_blocked: "تم حظر حسابك. يرجى التواصل مع المسؤول",
  // رسائل الامتحان
  rest_exam_not_found: "الامتحان غير موجود",
  rest_exam_retrieved_success: "تم استرجاع الامتحان بنجاح",
  rest_exam_attempt_submitted: "تم إرسال محاولة الامتحان بنجاح",
  rest_exam_id_missing: "معرف الامتحان مفقود في الملف",
  rest_exam_questions_uploaded: "تم رفع أسئلة الامتحان بنجاح",
  rest_file_not_found: "الملف غير موجود في مجلد التحميلات",
  rest_lives_status_success: "تم استرجاع حالة الأرواح بنجاح",
  rest_invalid_lives_count: "عدد الأرواح المقدم غير صالح",
  rest_insufficient_lives: "الأرواح غير كافية للخصم",
  rest_lives_deducted_success: "تم خصم الأرواح بنجاح",

  rest_keywords_guest_signup_success: "تم التسجيل كضيف بنجاح",
  rest_keywords_complete_profile: "يرجى إكمال ملفك الشخصي للمتابعة",
  rest_keywords_language_not_found: "اللغة المحددة غير موجودة",
  rest_keywords_purpose_not_found: "هدف التعلم المحدد غير موجود",
  rest_keywords_focus_not_found: "تركيز التعلم المحدد غير موجود",
  rest_keywords_skill_not_found: "مستوى المهارة المحدد غير موجود",
  rest_keywords_practice_time_not_found: "وقت الممارسة المحدد غير موجود",
  rest_keywords_avatar_not_found: "الصورة الرمزية المحددة غير موجودة",
  rest_social_auth_user_cannot_reset_password:
    "مستخدمو المصادقة الاجتماعية لا يمكنهم إعادة تعيين كلمة المرور. يرجى استخدام طريقة تسجيل الدخول الاجتماعية الخاصة بك",

  // Auth Module - Missing Keys
  rest_delete_reasons_found_success: "تم استرداد أسباب الحذف بنجاح",
  rest_keywords_error: "حدث خطأ",
  rest_social_id_already_exists: "معرف الوسائط الاجتماعية موجود بالفعل",

  // User Module - Missing Keys
  rest_already_spun_today: "لقد قمت بالفعل بتدوير العجلة اليوم",
  rest_badges_retrieved_success: "تم استرداد الشارات بنجاح",
  rest_exam_completed: "تم إكمال الامتحان بنجاح",
  rest_guest_limit_exceeded: "تم تجاوز حد الضيف",
  rest_language_stats_success: "تم استرداد إحصائيات اللغة بنجاح",
  rest_leaderboard_success: "تم استرداد لوحة المتصدرين بنجاح",
  rest_level_details_success: "تم استرداد تفاصيل المستوى بنجاح",
  rest_level_not_completed: "المستوى لم يكتمل بعد",
  rest_level_not_found: "المستوى غير موجود",
  rest_levels_retrieved_success: "تم استرداد المستويات بنجاح",
  rest_life_added_success: "تمت إضافة الحياة بنجاح",
  rest_mark_question_success: "تم وضع علامة على السؤال بنجاح",
  rest_max_lives_reached: "تم الوصول إلى الحد الأقصى للحياة",
  rest_next_question_success: "تم استرداد السؤال التالي بنجاح",
  rest_no_questions_found: "لم يتم العثور على أسئلة",
  rest_no_reward_available: "لا توجد مكافأة متاحة لهذا المستوى",
  rest_premium_required: "يتطلب اشتراك مميز",
  rest_question_not_found: "السؤال غير موجود",
  rest_quiz_exited: "تم الخروج من الاختبار بنجاح",
  rest_reward_already_claimed: "تم المطالبة بالمكافأة بالفعل",
  rest_reward_claimed_success: "تم المطالبة بالمكافأة بنجاح",
  rest_spinning_wheel_success: "تم استرداد بيانات العجلة الدوارة بنجاح",
  rest_spin_success: "تم الدوران بنجاح",
  rest_wheel_option_not_found: "خيار العجلة غير موجود",
};
export default ar;
